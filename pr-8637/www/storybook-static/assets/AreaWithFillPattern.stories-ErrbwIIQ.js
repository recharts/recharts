import{R as t}from"./iframe-By8qh7SO.js";import{R as p}from"./zIndexSlice-DYvehdKD.js";import{C as m}from"./ComposedChart-Bi8FXjYO.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-ClpVIGx_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-r7glpV.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DS5_RH6Z.js";import"./index-ClituBb1.js";import"./index-CDaF1yq8.js";import"./RechartsWrapper-8JRUcZyg.js";import"./axisSelectors-CLyUm9e_.js";import"./polarAxisSelectors-BRNAWC_f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-u_bsmvqB.js";import"./index-BfRBpH0q.js";import"./renderedTicksSlice-C273z-X2.js";import"./index-DZnZyv4Y.js";import"./fillDefinitions-CiWN9NlX.js";import"./CartesianChart-CglVpfIB.js";import"./chartDataContext-krev5TFL.js";import"./CategoricalChart-D2js4yPE.js";import"./getMaxDotSize-Duh4fGTO.js";import"./dataEntryStyles-C2Od05qo.js";import"./Label-D57gUSEZ.js";import"./Text-D4HAjz3F.js";import"./ZIndexLayer-D6r_EaQ4.js";import"./Layer-UZpy6dgC.js";import"./ActivePoints-CTsNPQMA.js";import"./Dot--Looyrtl.js";import"./types-Bht9R2B7.js";import"./Symbols-Xee4xetd.js";import"./symbol-DaUgGUZM.js";import"./path-BBMZd4YL.js";import"./activeStyles-Co4xid9S.js";import"./useAnimationId-Did7KwJ3.js";import"./SetGraphicalItem-D9iXrNQj.js";import"./ActiveShapeUtils-BzamCSKz.js";import"./Curve-CcnOEgUr.js";import"./step-7DsiQhcv.js";import"./useEffectiveDataKey-BD_ET-sv.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
