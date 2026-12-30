import{R as r}from"./iframe-DJbhjPvq.js";import{R as c}from"./zIndexSlice-CFrAguTh.js";import{C as d}from"./ComposedChart-CEAglfPK.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DEylPDQq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcZ_95qM.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DUNsbCnr.js";import"./index-DgBQ0NU4.js";import"./index-D5Sk5MgU.js";import"./RechartsWrapper-D1x_j8ZY.js";import"./axisSelectors-OQZrqNTN.js";import"./viewport-By60vb6z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CKNFr0BT.js";import"./index-BT3NaH8h.js";import"./renderedTicksSlice-C_au7PX5.js";import"./index-DJtEKyra.js";import"./fillDefinitions-mQtGZLpx.js";import"./CartesianChart-Cb5HN5F4.js";import"./chartDataContext-KTjdwb23.js";import"./CategoricalChart-Bs2cAgtr.js";import"./once-Cymp7K-m.js";import"./Layer-DAZ7KzAZ.js";import"./dataEntryStyles-BQkbalEF.js";import"./Label-DEqc5ZgL.js";import"./Text-Gf2dcKTK.js";import"./ZIndexLayer-0mnm_idR.js";import"./ActivePoints-Byy0apiy.js";import"./Dot-BoJbWOdN.js";import"./types-beW9__6A.js";import"./Symbols-r4t_PFjo.js";import"./symbol-DglkOnBc.js";import"./path-BBMZd4YL.js";import"./activeStyles-BtohoqKr.js";import"./useAnimationId-uaNdQCag.js";import"./SetGraphicalItem-DRQgmBm7.js";import"./useIsDotOffScreen-CcITsn56.js";import"./zoomAnimationRegistry-BcWHfz9H.js";import"./ActiveShapeUtils-D2ND4Wq8.js";import"./Curve-DACTxFJZ.js";import"./step-CofvfgXS.js";import"./useEffectiveDataKey-CMJJ0yUW.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
