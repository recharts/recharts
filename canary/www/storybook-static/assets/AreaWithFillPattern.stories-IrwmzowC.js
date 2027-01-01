import{R as t}from"./iframe-BBMbOc_X.js";import{R as p}from"./zIndexSlice-C-j-ysJz.js";import{C as m}from"./ComposedChart-D_NIzrbX.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-C-XthMHW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-9y4Smr01.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-8MmnZXzc.js";import"./index-yQOiBYZs.js";import"./index-BhjLNdLK.js";import"./RechartsWrapper-BPH3aO2D.js";import"./axisSelectors-Cc7XTECD.js";import"./viewport-Ciz-inVK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BucAuAh5.js";import"./index-C8vAM4Xc.js";import"./renderedTicksSlice-BnoezkN7.js";import"./index-kpHcLiKp.js";import"./fillDefinitions-C23xpR-Q.js";import"./CartesianChart-Dd3zim4H.js";import"./chartDataContext-CsbOtlDt.js";import"./CategoricalChart-BUMWNF8C.js";import"./once-Cymp7K-m.js";import"./Layer-B2ym0fDq.js";import"./dataEntryStyles-CNdncmw2.js";import"./Label-BbpM34ay.js";import"./Text-GVbWBXYP.js";import"./ZIndexLayer-BMpDpCdI.js";import"./ActivePoints-CROGgONT.js";import"./Dot-CX-60fUB.js";import"./types-Cn4iB_4h.js";import"./Symbols-BbIA_1kw.js";import"./symbol-GHnEWM3n.js";import"./path-BBMZd4YL.js";import"./activeStyles-CuvKckgj.js";import"./useAnimationId-ZnFjz7QQ.js";import"./SetGraphicalItem-5JCDKTz-.js";import"./useIsDotOffScreen-CIxKPGlo.js";import"./zoomAnimationRegistry-DCoLqKzc.js";import"./ActiveShapeUtils-CNfBFQwZ.js";import"./Curve-CFL6tDTd.js";import"./step-soJO17g7.js";import"./useEffectiveDataKey-ByTwycxx.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
