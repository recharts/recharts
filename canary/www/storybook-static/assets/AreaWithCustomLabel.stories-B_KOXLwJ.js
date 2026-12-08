import{R as r}from"./iframe-raGBzh-L.js";import{R as c}from"./zIndexSlice-C0oaDPL-.js";import{C as d}from"./ComposedChart-C_idlUrj.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DrmDzLvv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVI0auT5.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DJTslpoD.js";import"./index-C1uzBziJ.js";import"./index-DggPupuN.js";import"./RechartsWrapper-BfN99Ne3.js";import"./axisSelectors-DgwfZSvj.js";import"./polarAxisSelectors-CIUYHwbg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-S8zE0voS.js";import"./index-Dd6bDk-r.js";import"./index-DIbkuxWc.js";import"./renderedTicksSlice-BZWDYysB.js";import"./index-C6A7vynH.js";import"./fillDefinitions-C3F18-Zf.js";import"./CartesianChart-N4ReBtJN.js";import"./chartDataContext-CAtQJpk9.js";import"./CategoricalChart-B6XOMJ4S.js";import"./getRadiusAndStrokeWidthFromDot-Bnb579Vd.js";import"./Layer-B6WQLcpY.js";import"./dataEntryStyles-pRq4IkFK.js";import"./Label-DVeepFzi.js";import"./Text-DBKGdk38.js";import"./ZIndexLayer-BIVVcqlG.js";import"./ActivePoints-BFSefFwb.js";import"./Dot-C2hWz1hi.js";import"./types-H3-f9occ.js";import"./activeStyles-BQ2lf2EC.js";import"./useAnimationId-CTAeaSkg.js";import"./Symbols-D7kgcaqk.js";import"./symbol-C0j4LRFR.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-ClJdS_Wd.js";import"./ActiveShapeUtils-DjHGBWEG.js";import"./Curve-5UjMjcEZ.js";import"./step-B4sZsFry.js";import"./useZoomAwareAnimation-DmMoi4P3.js";import"./useEffectiveDataKey-CXEZsUzz.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
