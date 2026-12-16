import{R as t}from"./iframe-BIhbIIO3.js";import{x as a}from"./RechartsWrapper-Bk4tSFUi.js";import{R as p}from"./zIndexSlice-K47-P8dZ.js";import{C as n}from"./ComposedChart-CXLfpl9s.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C9H1pJ8X.js";import{X as l}from"./XAxis-BdLGtB_M.js";import{Y as h}from"./YAxis-CPf8e2EP.js";import{L as c}from"./Legend-5hnu1e04.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWmQZNrv.js";import"./get-DkFe6FfX.js";import"./axisSelectors-VVXvaH2V.js";import"./redux-toolkit.esm-B90ydxYX.js";import"./index-C-qtlBRV.js";import"./index-Bdt5goKR.js";import"./polarAxisSelectors-Cfc7Lsrm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-O2M0RtZP.js";import"./index-ARnUtcwK.js";import"./renderedTicksSlice-B6krMquY.js";import"./index-B4iZSpQo.js";import"./fillDefinitions-wWdzyFCn.js";import"./CartesianChart-CxFW__ov.js";import"./chartDataContext-Bj5QoBPw.js";import"./CategoricalChart-Dd9Rh9JI.js";import"./getRadiusAndStrokeWidthFromDot-CZ4oCJc8.js";import"./Layer-Dbsvg8Tr.js";import"./Curve-Cqae-5a2.js";import"./types-BoCec363.js";import"./step-BK8iabkU.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B5oZ9mXS.js";import"./dataEntryStyles--WVJL8K6.js";import"./Label-D3wp83bo.js";import"./Text-DWrrVuzo.js";import"./ZIndexLayer-B_2WS7je.js";import"./ActivePoints-B4s1zadd.js";import"./Dot-BkXMaDyA.js";import"./activeStyles-DTuJQvym.js";import"./Symbols-Crdc9ijv.js";import"./symbol-CbNZKr0m.js";import"./ErrorBarContext-DNU2Fith.js";import"./SetGraphicalItem-BKOvnvti.js";import"./ActiveShapeUtils-BBaL-e3p.js";import"./useEffectiveDataKey-D7khUh-T.js";import"./CartesianAxis-D3J1TIz6.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
