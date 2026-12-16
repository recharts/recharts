import{R as t}from"./iframe-pw1FC4AW.js";import{R as p}from"./zIndexSlice-iAouLKh8.js";import{C as m}from"./ComposedChart-BcwSn8Br.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BvPEmyUg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D83-ev0V.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CvVIelmo.js";import"./index-B-UuDP3s.js";import"./index-BDzaDQ2v.js";import"./RechartsWrapper-DXvCsTCA.js";import"./axisSelectors-DNfBD5-_.js";import"./polarAxisSelectors-9nfBHfNI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-wR-m90Nl.js";import"./index-DirF9xsC.js";import"./renderedTicksSlice-BId3UrBn.js";import"./index-BhjOxBE8.js";import"./fillDefinitions-C1zvqsVP.js";import"./CartesianChart-7BllOkG7.js";import"./chartDataContext-fimPRh_C.js";import"./CategoricalChart-CjiVRipi.js";import"./getMaxDotSize-BrIjeC6x.js";import"./dataEntryStyles-BEqJ4T0U.js";import"./Label-CA2xSrLT.js";import"./Text-DuGs21c0.js";import"./ZIndexLayer-D8k3nAZu.js";import"./Layer-okuTi_Y_.js";import"./ActivePoints-BRFSN3qA.js";import"./Dot-pX4039-K.js";import"./types-CfIWvhfq.js";import"./Symbols-D72G9oet.js";import"./symbol-dKLWsprx.js";import"./path-BBMZd4YL.js";import"./activeStyles-7Vv16Agk.js";import"./useAnimationId-DvTKiKYc.js";import"./SetGraphicalItem-BYc-T66b.js";import"./ActiveShapeUtils-CydntjuP.js";import"./Curve-DTKUWXHj.js";import"./step-DlldXyjQ.js";import"./useEffectiveDataKey-D2K9xkrF.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
