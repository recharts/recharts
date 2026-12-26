import{R as t}from"./iframe-B_T8oiap.js";import{R as p}from"./zIndexSlice-Cy51zyhH.js";import{C as m}from"./ComposedChart-DFQasZck.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-C-BTxdAu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-5JyEowAG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BTn8A5Ow.js";import"./index-Ds1L3icu.js";import"./index-DSyMctSv.js";import"./RechartsWrapper-DqM8jpqb.js";import"./axisSelectors-DtdxGdo6.js";import"./polarAxisSelectors-BNFU40U4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQ2I9uWl.js";import"./index-BZqANZam.js";import"./renderedTicksSlice-4WQ_SjJJ.js";import"./index-DpEyy-uS.js";import"./fillDefinitions-9HCqSvbr.js";import"./CartesianChart-DKJsM8RO.js";import"./chartDataContext-irrMg7K6.js";import"./CategoricalChart-CjYPGDut.js";import"./once-Cymp7K-m.js";import"./Layer-Beb9BqRQ.js";import"./dataEntryStyles-DTUFyOWQ.js";import"./Label-Dy4mTb6g.js";import"./Text-DpWcIPGL.js";import"./ZIndexLayer-DtTSTPym.js";import"./ActivePoints-Bz1b0uV4.js";import"./Dot-fKixnhvk.js";import"./types-DRV8myEZ.js";import"./Symbols-Ga-fGo6S.js";import"./symbol-DjzGOr6K.js";import"./path-BBMZd4YL.js";import"./activeStyles-Da8bm1yp.js";import"./useAnimationId-B6XmN604.js";import"./SetGraphicalItem-DjjVh0Lw.js";import"./useIsDotOffScreen-j97FCFZB.js";import"./ActiveShapeUtils-DrF1q3pd.js";import"./Curve-B5s91Vh3.js";import"./step-BmiPDFOy.js";import"./useEffectiveDataKey-BcGwRxK3.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,rt as __namedExportsOrder,et as default};
