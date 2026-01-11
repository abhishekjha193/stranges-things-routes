import React from "react";
import Navbar from "../components/Navbar";
import { Link, Outlet } from "react-router-dom";

const characters = [
  {
    name: "Eleven",
    img: "https://th.bing.com/th?id=OIF.XCaVm3nJu2Xwz%2b0DdpIe%2bg&w=284&h=174&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    path: "/eleven", 
    info: "A girl with telekinetic powers who escaped Hawkins Lab. She is central to defeating the Upside Down forces.",
  },
  {
    name: "Vecna",
    img: "https://th.bing.com/th/id/OIP.LApAa_8RsM7DrUPMCdINEAHaEK?w=310&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    path: "/vecna", 
    info: "The main villain of season 4, a terrifying force from the Upside Down. He hunts the emotionally vulnerable.",
  },
  {
    name: "Will Byers",
    img: "data:image/webp;base64,UklGRpIUAABXRUJQVlA4IIYUAABQngCdASqHAeoAPp1Em0olrq8tq7SbkeATiWVuO7ubC2wCzKHdluL2ToEwxCew9wrip6+EyFXsH3cF/3r7mP//17v+T/I52rrEaNz8Fj4KinT+Pceiv/hTXhwXjrAd4Ku+r/wrtqAdpG7394XBqAeqM0rENYwFVvaWb6b8kCGWSMNixMzQNADTsGm922yQ36/t6amjmzCtNJmNRnqfkwjtrMCR7BU6YB2D74SRaokSF9yYFS3EbU/VXvnJZqbDRRrrs+naev1j68GMHgjte8wp3lTuQx+qE9W7WABHwhLP1enKpmxZrs8mnt4OFbZOqg0DG/b0QpKHXhvty8w6sHsOhAOD4IhtK83L2XQGUHZ7zYsDu/lDgqL6ltQTPc4CESD7s/6HTkg859RdU94igC73Fd513t1CJF9vXHInBE+UYPt2V8fFqv8gmJ1fJZAwvxGQ8HGewFiv/vw0DDO6iGSSWcYpWU597PE4sHDtBSPdjZ9oQzKOXTCXLl1DuT+sECdpcvaZGvU16FiK8NguPhUsdC5xlxt246rttOYX+1Vr0hb2yi+Fpz7W0rjrwIhsMCPRV1MiyjMlkjZx/iP011UecOKbliZKHxAHGq+bQjUXI/Lx3LGNdz9WtfWTxocSnpTQEinh79Et55GhCFzotTm7MSIPAFHEL9Fzijr5VkTZnkLPy93DB3kdN6mN1y5Voh2tkefSY6lQWetCwsBEYBvtKckwkbQv7q5ekfzKyZGpX0gBeYP6drERxqF/f/IxbOnj1uNuztrwSAuMjSWrPq2AbpoDWHZCxlcYM3qYGlp3UHUkLEYNi2amtYP/tdFiXZyukFFf8xzN9MNjTmWNFuD9wR8RU4N4E0KdNDfdSZ+jNuPoolkR92gEFVlgJWhBH3SdqM5/0SeJLfnYBoq7h/odzWs8d7Wr5lzA9gYZjsUFwffxFl9asdC2OSmKpLzMwR76tnEIXuYUuzWpYeIhG1tTrGFWwB71woftMU8KYalYGVpVACGLkdZVmyRb7poT63iyLDNvFRsnQmwA2//rghcAzn62Znev+whFTVHeu3K+gun9k7F/mTCJbkg03p5NJ8iJJroa29WMXp1alkGPG2xJHeSV0a6AGrRkzIne406o8LZlPIIE3eBAZu9Mm53iVIkdnspl/auTZy7G/73mWJHjIelZvHXqt2DH03L0gaqKUh8GmeTH8Sjt1b5mnvorX8DXlJGP8cWC339XJqJC3oSFwp9+QcFW3RfufoSO0WZ2ywVcq5e4Mt4HJ+aMi896JKxQBAK0V/sZIQevwsyUx4WjPzu1hinakH6WRqFjHT531ZkNzHKRJFwoU751NKlV3c84VNmvNHa6m4gcCvMec2qlOD5NN70t5FNTWNgRIOrnrXKE/IIItlupwVHAS3RhY/RBeLK/KjKmtz5raW1bFbdndjLdhbpycxtE6KXiWlLUgB3WpZJcUF6Li4de6sPoQI3z5yc4xVPqp34EKu4urLIkoAabBxIspNG/1Q1SY79s9W2dde75kzpAzO9dcxxU4j9nvXGsRYWnbZwDdjdraVVyPd5o28TgsYTTzkUStJWI+dhn2DbW+WsSbdKE7z9Qa3BoeHwnfTRbWrfM3kehnFy81UGzXUy3tXguEf+XolSdypNAoemzdHeqaIR21aywTOSUnF5aA6m+Fr/hPu8C3k+ZBCNdYOzXyFzBIIAA/s+2JcJth4rPHYyM1KcxiQdYxaQs++Umi/mEHzSkuK+zIV77fHhINdEHdNFoTfMqKFpGR6X5y7ryQ4yUZBN53tBe9hfEFny/50KhaPdXrF7fjUumyoZsCVLF0dnSc7v0O6BUM7TK0jiJ5ZI0Xtab1OLCwT8S7qA7FLoJ/gVOkKS0LDUmvobOoufKeNb0ErHNyBF+FSeUjG4xWbStxTWLkDq0UuEpUzZCeAfroIQ9Ta9iHYpVVjpqmiM48rUekSOfmJS0QpRwBLMsZ1BmEQWQWLw4KJKRJ1iuUrGI/3dBpH0rF52+43DfQN+QREFS81qB/YYHUt4vO6LjiN3KVWfwBBWt4YHOB9qfwVVfSqmUp21RFWAr/1DYyWYhgJ8wURAewN2+RIwsVNSwfDWAjXk2gtTpePCQcnlEAVIIa8iEDL2lVITr6wiL526w/PSScdAS6LEMK5dflRyXs0iSLfOAgVDiGDPk3jaW2e63nNbVH6+HGHsZmSUDAUG/7hBGqwuiL5i6ULWvVfi4M9kNmjxMWKK2i6HIEi/96E+PQTLYCTQALmkKCHLUkiwlPJuKlMgkvWP8mxPlB8imBkTfuVbcz0nO8LdSh6F+nznUmCjzLKEtsA+gayBafetACmatz1USYyz7BAYrJ3Ep1O+FN6/R7D4dy0DoXechiEPgSI5JmR6J3O+b5e7wWCnPdt13VXRGjXrVobkSQkvzdHqtTgVLRAtoVvnWcyrx3EMl3cxMIg8phi9H7xTkUYPKtHaoPq5lH94v/g/1k8ArZfzoO641EMhS8zLZylUYSLtQqV+B6w29pYklsi/sjwuNU3UJ0fk2mkWQFt8/ADSzGHxUG+HeoyIDwWXBRd68uqG5xgFKHD7x1mAn4oAbS5rBnHbigBUbyfHAUETbzg9MkKmk8OejRCr6iFtcZbZvv8/2qKih//+TxrVQJDtJeJ5br81RY8glyNEN+bQzw4qvWmK+b7fYfzynvkfemWUKaqkcTBL1Z2XOBWaHgdYhXKwVizMGK3oQ102DfAFVrpyekJgcu6qWU7EEUNa8Z+nHjQkCQhXAHxTVOfWNd7gtfpBn4SezY3e4+LxbZq0+scpC67jl0wobUTuY9x/MYSgx1HkQDTJKBkhE6vsf5t2sy32axKjOdOruBjnaAmV2QOGbtvpFr39DiSjL+tpEBjXbfooF0PNli7eYU2FAexhCqoagyM46Bl87+CUYooT90M1uZFle/sY8cRVLkmVI3n7nSb5JrjVue97n0XoKjNAU8lqK0xFXiSBT5P3iXTNcN3rAGi1BNEGErkwz4z28ag/mxuiPvgzwDWmic82GCFCanr6r1gMssK+bUYYyBWq3ezKhfP/vNXpFwN5d+0cQGcqvZGW0Ad2Lx+KkKvvhOB6CdAi5lsOFfLVJJRUa/2vAmRsmWdlNnOCltWhyG1Un5yA4KDnUJ+AHml4gfgkf0/IwT9jOBCOLNQ9OqOgsCesEfoL19PFYaK1rG8AI60YLd3gYlyayNB1fMqP4QTI6fYcDy+82+bpphL/gyVAkMrJiGR92X4WeRiV6IlQEL3fMxivy0lTlq5RVoYDAoek95KITH1Ua6y5wagg4bXY1HtKt6GhIIWKTNOb8NZxF6giPv4mLZntcEuEe7vk1i+AaOmVYEgPz+Q/D1tft5vhiHVRi2J3H0cFbnBXuUOXSqLbBuEgN4K9frk0mXp1m/clQUZ/TpRg1Q4UwnQdmhg2uKHlXFCgoYEWMNUkCEyf3HS4MQ9QiZSxUBsDa4RAYXEPd0HSBQTNT39ir01pU3z0x7bO9Mw0C142M1e6bPKyBq+GTizwxxC5EZZ+Jdt4JXXxf3Qv7Zrf1l88MiDcs+9n1TWS70ieLMmAzl1jhc1DC19t/3Uyxp8jKMn8ze1At9JP0AJVUYVH8rnubR/xov1fSWeVFIybk7pTfVRofHFR+Ylzk5D5C1RCUvUVC3vudXMekZgno2VrGzi8XKcqk4taXVONY3pzExZiKLpFvFpHG+KRTT5bEc6ikQzZjyAovsTJ7QHQWTxOlMSfiI8F1YcRO6NHZxeUy6fDdYmMQxFY391mJgMTZr1JkGFT1Y/jl+vSQpyoxWRGF/8Jaq3cL1Q2oRd5rIiULa2rs5Nd7dP15UGosuYKKf8wOViH4FOuN0j/gaaQRE1ZHsUBVk9o/2xfVQ1+vaS4z5t90EfC5NNXcc0J+op7uy5Zb1QYuAdQMZo1Nnvm5A+tXyd9XTiAgR2I+6LUqutjQ18E4Aj9B0AxK+oUM5XYWhMq362R66+3MDK10+viwFfs5y4Enflo+ZeybTNaCspLuWbAIDr+oehmfI+l0ypzoAyrSQEAIURbwvVAQMWxI2MU9hylTr1FTG7g9mz7tYxq7fUzgHBJvkUjvS1+09qP7lk+Orj8RF2l3EgnEMri3AUD70rMVaySU2QsOpuZ/vF8tJIOM63lEMH8212gGQkueOg2rQvWtxNCC1KMKfBzuSWRJMwq5wQuvwzVrkxs6It4scM3dxBldVxFALplXrlKU4+NpQ/bYfKxtDWXw+a+sSJL1JBJPKkdXK6KXU+WoX6DWNsmc/hWSgeiUB+SLn/tPXdpim5ZDzo72SYoh6Ce+9Qp8PRqpG3fNR4aQo5IIwMsY+jw6EMNIZRkLsZ0gEqqOyPCNxnK18rr7EgXs2IXRK8OEKWGKupux1sHZ7Ynx7qxz5rlQVI2ktxYmL90QpsKBJpsnRlONKpTwVx7rOXTIkl8KYVIX0W3q3P0xIfdOx6yIsSUmMI8aeOV/YIAUYpZSvz08/t1mAXbb94NHqIwyvpJc9UGqi9lwEHFYk16O1XYYYaW5A1dUsREq05glCXEpUSugoKYWyMjmbuAa16xbK0O+JHV4+d0fT6+iHBdAp9HAZjOI9xc1ieQ/OzUyMuatZfP9QgO/PGpZpxmTy5A1YNphvusqgxLFeLewgNKbq5Emkq4IPNO6WgmUaDGIDyOn3nV8eikxteaiRnIBEA2g4XoDbidiAJDfwblmDpZk7XOba1z0wI/Kymb2byeuyF1TR/ttRbSV0MDLIFWWu+9seKEtw6cy066ox1sof7A7bQjU9qIoI+fQgi+skmJ0wweOzzCyl8QX1YQXcdS1kYzbnIxUu6djgpPMbb1Cln82ytknmZI04m4Hw2AkUZPE3fV2FbmFZ7+u1Vz+TZ29UhO8qf6tpIxxs30jOihRjGiWClylIDJwDUd/eoQy/JIiI6tjnO61ja9NYXgZKEmKYj4X9MgaLCRYUbyb2asPn34UhyBT2L3dzjK/OGi3R/EOd+fG8G5/q/YlKuk7wBMqwmFhA5aXAZt14LuwzmoKowD2v9ubm62+KvywdRbC6CKcjTX/+a1aRjd9NPjogQA0OsaD8gz6OlPolZm0uZB7hNvl29Fxx+sZV2I5YvZZpbNAJ0qDd3uT+YYbSGF8ay55in8orVRjpbLJ8fgnHPN6kBIiePvebEClgFu9PZmEMj1T2ipY1uENvD2uS0Kp6Hx5zMhdCN0uiA+dPGmsNsPhsZQsLgkQ5JuDpXfx0s5yc2qz/QSJtMV46o9bh/JjiTlOIiQftM2Uy3j8Z5tFtsiK4HGZoQYzat5gPBTjArN8dW9FeqkYEAVuiT6vn6zbyP79a7xW2yWhotQ6bjIW4WYzoAgb4diD/KfvNSNCKctIvDvXkYZhK3CKVpm0Pd91nlQGZwBsWLhCwVW36Tz6P2OGqUrD9OL4wwH1jzoqeTyPzZir/tAFmGBG6PsT6V1j0AW37IqsIDXvLeCeI0eZKBs+V73fJH6fYWf1eNXh0vOlFhbU7W7v0RVp537fI6JQM5doHktkHrfuqOme+HHG2tR6/Cfuq++0ixyBQA8S0lHPVwKejemhkyx+eJppj4a6pGDroV+64BJYPVKXHq79C3mF7aKXRkMFdmYqhoy/8F3hsj9jfZQnR+srIlILvKQ34QdKFfeH+vWrI9z8kgQR5RxlNnkjciE6pSy6B7TGTBp7Dt8CTc36+uSa66ICUKhOS/kz1Imt+xaiEws+iGlnOA/AOgXzxnt5LoapSU3hKKgSJOIhajDVzvEMVf7E1OsQzhwKpOiKerZlbgDGoa1NGOOvVkXs9h9cj0HlqBBsnW0y1jiaGxaz3Y7vBuaG07YuEaVfTCj2ejHC43mYwb70EL4e0SvfBOi/qcxByfPSRGk6p38Frd/1kD7IDbIhPP8EC0f8nqO8SK+wAbXuxTyuXbTqYH0nNcmDfDwNdhtYcsPkTqCBcswx1sHL5eGvcB6XjEvyFA3YHR0ChKm8ZIN3YUndO2rS59VLx6qTkcQS/LVIBVOU5z1oTOXI8e6Lq8ANtVkWG7jmPsBmDL5mMKTXdwNxhzbjn0LamWNyPUbI6ol89S1V2Y7H5n+GwlIfmOFv8bIMXeCsgFhTLUDEcV0hj72BvSWxKTteT2LBqq7IISM6IMWUYhAfbQA8+OBhvH2rDeow6zyaTyNHZenFvBLlnajq+79Y1tyizDBdIIEMoOCrG/fmX6CzZH8cbhB7+1UB9VgMq5F+mrJlB2xaQCVnq0F5GWnt53V172ZuoaY1ZYt/5vlUvAyyGXY+4MwiNMOtqIs1pBdxl52zfExp/Wdf1Of9U60HUbtl798nejmMCeaFb6oGQu+Nhm8EN9B1c/kOnnoDHHY5fgDGw+TmIKRvka+r4yLfPMOusOKiOFQLdrYNlnsmPTHfvrwgQ5yqcmv6ipPMBiH1X/37K0gJFzZRRMCXb2rPbjLVnIX6uJg8zniaiFykEyhQA2YZI9Jzusyq00QIwmUMXGHhdUVcay/EOcHaPWq3pZ/gBTJ9SCIDe6rIiiVoxVk4E6T13BmFNB55CWH+qd5pjsNq+9u4O0xQ6/2OBUuPUhQJTcVfUbfh1z5kfgXNVuLlJ8b6BOPjM7KtqA6sNmhfXgp4Nv8R4r2u0eGb9o16nxvCq3TKOujSTsgBg+H2vEPMAk71ErGg8KtjtApiaXl1/6SDIFJyq5OD91Eg4pUSt8B1vg5EPUO/g6pXjsoRtjWGNhskx+pYBKhloCX1NMzRQ8YYQE9G9qGG8uHvCYhPGH6tLSKwFd9fqZ6CEtRuuzQCTbeiyrhAx4bh+B0gidkCuS8XjShGqm6mj8uNgu2QY6G6OD/65dCnIYKcaS3OJFiSk3HlhRNxOciZ5L5EQMlGXs8glA9ansOUbYkLTsO91qkOJ1RWgNBh0VNcApQ4U3hzL4KdvXniJUKRoVcsF/3cDvol4WgFeszba3MRgzwCeXHmj3KFU7QeB+RsUkamTgO6snVRqfUhckC+WOeTcyySgAAA",
    path: "/will", 
    info: "A brave kid who survived the Upside Down and is close to Eleven. He sometimes struggles with visions of the Upside Down.",
  },
];

const Characters = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-40">
      <Navbar />
      <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-10 text-center">
        Stranger Things Characters
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {characters.map((char, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-500"
          >
            <img
              src={char.img}
              alt={char.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold text-red-500 mb-2">
                {char.name}
              </h2>
              <p className="text-gray-200">{char.info}</p>
              <Link
                to={char.path}
                className="inline-block mt-5 px-4 py-2 border-2 border-red-500 rounded-full text-red-500 hover:bg-red-500 hover:text-white transition"
              >
                Know More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Characters;
