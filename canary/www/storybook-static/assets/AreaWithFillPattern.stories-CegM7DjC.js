import{R as t}from"./iframe-CtKDf9gk.js";import{R as p}from"./zIndexSlice-Dc910ahe.js";import{C as m}from"./ComposedChart-C2FPNekg.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-q-Z_95TT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bxi_Erl9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BwCOsLkU.js";import"./index-C1QX9NCG.js";import"./index-Cw_nk4pS.js";import"./RechartsWrapper-DHFI_VpD.js";import"./axisSelectors-r6whePwW.js";import"./polarAxisSelectors-DtdUqSXJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dg-WEc2u.js";import"./index-DvAZ-0xk.js";import"./renderedTicksSlice-AUUKkw4k.js";import"./index-CPlbUzZW.js";import"./fillDefinitions-XtS08d0f.js";import"./CartesianChart-B-rI_RQh.js";import"./chartDataContext-BlWMGBQe.js";import"./CategoricalChart-Br1XjfS4.js";import"./once-Cymp7K-m.js";import"./Layer-CC40YXS2.js";import"./dataEntryStyles-COd-jwJM.js";import"./Label-DNlEYC3d.js";import"./Text-CmZn3p4y.js";import"./ZIndexLayer-DeL8uJDd.js";import"./ActivePoints-BBbgFMMY.js";import"./Dot-DUvk4AsF.js";import"./types-BOFysFyM.js";import"./Symbols-CydEQ2wF.js";import"./symbol-exh0EjHV.js";import"./path-BBMZd4YL.js";import"./activeStyles-p66YbNbd.js";import"./useAnimationId-aUZ3vA87.js";import"./SetGraphicalItem-fwPUAd15.js";import"./useIsDotOffScreen-V6mJKqRq.js";import"./zoomAnimationRegistry-B2Zc8Co8.js";import"./ActiveShapeUtils-CsLqfc8w.js";import"./Curve-_h9D1-JW.js";import"./step-BVOZg_97.js";import"./useEffectiveDataKey-Crdl2isZ.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,it as __namedExportsOrder,rt as default};
