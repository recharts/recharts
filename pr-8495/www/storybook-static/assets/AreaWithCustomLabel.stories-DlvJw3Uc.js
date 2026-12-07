import{R as r}from"./iframe-DfLrRbC6.js";import{R as c}from"./zIndexSlice-DfzaucB6.js";import{C as d}from"./ComposedChart-DCwuKg3f.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CQNx-qwp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C28Dij1e.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CPEnOpkr.js";import"./index-BaBFqHdY.js";import"./index-BiofaY3y.js";import"./RechartsWrapper-XJXasRbC.js";import"./axisSelectors-BWiGedLH.js";import"./polarAxisSelectors-CFeSFUUM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BsGZqnRm.js";import"./index-B1nzFQ7s.js";import"./index-0Bc8dhXK.js";import"./renderedTicksSlice-CGGJjLUj.js";import"./index-B02fm4KZ.js";import"./fillDefinitions-CSdVM3up.js";import"./CartesianChart-DK-tcUlS.js";import"./chartDataContext-yLVUs2bk.js";import"./CategoricalChart-DVUOXdIR.js";import"./getRadiusAndStrokeWidthFromDot-9bhvLjQp.js";import"./Layer-CF3Gn38g.js";import"./dataEntryStyles-BFeqIjQc.js";import"./Label-Bpk2s3id.js";import"./Text-BX7Aii3G.js";import"./ZIndexLayer-BwilxKxZ.js";import"./ActivePoints-TTVZuTbR.js";import"./Dot-CmgMFv9-.js";import"./types-DqbLoKLG.js";import"./activeStyles-BVvUOYuU.js";import"./useAnimationId-B2oCr5Qy.js";import"./Symbols-BkfLL8Fj.js";import"./symbol-DinY8aEz.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Bbh3b_3I.js";import"./ActiveShapeUtils-DaU8--Ze.js";import"./Curve-CL6wIYOU.js";import"./step-C2F3ur13.js";import"./useZoomAwareAnimation-CNxSXd8z.js";import"./useEffectiveDataKey-DYs2_4b0.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
