import{R as r}from"./iframe-B1LV-w8m.js";import{R as c}from"./zIndexSlice-B0OGSED5.js";import{C as d}from"./ComposedChart-CwPtuBGE.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DitISSqW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-O1k858VD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dyp2h4E9.js";import"./index-B1bO65t-.js";import"./index-XJMeoYGw.js";import"./RechartsWrapper-MU3OELFR.js";import"./axisSelectors-ckwnIhlc.js";import"./viewport-BqXyO_Og.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj-WiXNO.js";import"./index-CSwkdj7o.js";import"./renderedTicksSlice-DAkR2L8m.js";import"./index-Dva1maGe.js";import"./fillDefinitions-CgXazH7Q.js";import"./CartesianChart-QesYBiFH.js";import"./chartDataContext-B6sCqTpq.js";import"./CategoricalChart-B8grTnwz.js";import"./once-Cymp7K-m.js";import"./Layer-B-k_7z2h.js";import"./dataEntryStyles-CrEFguW3.js";import"./Label-d0XuY6xD.js";import"./Text-DodJ1nAo.js";import"./ZIndexLayer-BUDMFh6x.js";import"./ActivePoints-CyrX8Dr0.js";import"./Dot-DzCAGCMC.js";import"./types-DTyln5u5.js";import"./Symbols-B-VRZJdm.js";import"./symbol--sxFiwWu.js";import"./path-BBMZd4YL.js";import"./activeStyles-BpemluXj.js";import"./useAnimationId-RMq_t0rB.js";import"./SetGraphicalItem-B-S5dX3Q.js";import"./useIsDotOffScreen-D8KtWm5R.js";import"./zoomAnimationRegistry-CLdVDVb2.js";import"./ActiveShapeUtils-DRUkJBKY.js";import"./Curve-D27YM33D.js";import"./step-BltuS9Ny.js";import"./useEffectiveDataKey-DKeyEawm.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
