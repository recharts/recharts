import{R as t}from"./iframe-BaA2FupK.js";import{R as p}from"./zIndexSlice-DFW9wZdN.js";import{C as m}from"./ComposedChart-4_kDdSiP.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DdwC-RP4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Br9SzO8s.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-vk41_pqK.js";import"./index-C5m5WUYy.js";import"./index-wEVPaW7w.js";import"./RechartsWrapper-CBOmlCj0.js";import"./axisSelectors-CpsmAs32.js";import"./polarAxisSelectors-Bzrw5b0j.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DScyeDu9.js";import"./index-uBS_Q0kk.js";import"./renderedTicksSlice-BknCt-Ax.js";import"./index-Dkddm-QP.js";import"./fillDefinitions-C5NqRV6j.js";import"./CartesianChart-D0QrgsVw.js";import"./chartDataContext-CzgUVSkE.js";import"./CategoricalChart-DIA5g-2r.js";import"./useIsDotOffScreen-OpBIzzP8.js";import"./dataEntryStyles-CZW_NQy8.js";import"./Label-BrXTZ7Qb.js";import"./Text-CXgQZN2q.js";import"./ZIndexLayer-ZK5mLpvj.js";import"./Layer-DsDnaKyG.js";import"./ActivePoints-Cgc-frtj.js";import"./Dot-38d8GUbM.js";import"./types-gQkfoTHd.js";import"./Symbols-C0QzHDmk.js";import"./symbol-DFAU0D8w.js";import"./path-BBMZd4YL.js";import"./activeStyles-DEWqSi5Y.js";import"./useAnimationId-yw1u17DC.js";import"./SetGraphicalItem-CzyDFyev.js";import"./ActiveShapeUtils-CN8ZQRCi.js";import"./Curve-BsMtwODb.js";import"./step-P4z05qCj.js";import"./useEffectiveDataKey-CCJgg9tu.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
