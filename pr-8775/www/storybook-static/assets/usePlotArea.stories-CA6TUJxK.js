import{R as t}from"./iframe-BMaSlBqH.js";import{E as a}from"./RechartsWrapper-DZinUeEs.js";import{R as p}from"./zIndexSlice-BdJPpV6C.js";import{C as n}from"./ComposedChart-CuwSUnc4.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CXAhfEYz.js";import{X as l}from"./XAxis-DrV0iSUP.js";import{Y as h}from"./YAxis-Cv6spYNK.js";import{L as c}from"./Legend-CC9tNlq7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cvtg2fCr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-7glOAHh5.js";import"./redux-toolkit.esm-gGxiL5QF.js";import"./index-CGLaPiLS.js";import"./index-BuFYIQOa.js";import"./polarAxisSelectors-DpMj2chk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-k9EFS2Xn.js";import"./index-CRI1b6ef.js";import"./renderedTicksSlice-Fivsf8I7.js";import"./index-BV0zvuB0.js";import"./fillDefinitions-DuJjL5LP.js";import"./CartesianChart-DSByHnr1.js";import"./chartDataContext-BfSwShES.js";import"./CategoricalChart-CAwl6btJ.js";import"./once-Cymp7K-m.js";import"./Layer-DPU6ij2L.js";import"./Curve-B-dDPssG.js";import"./types-BSkTEAQV.js";import"./step-DSstawU8.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-1rAjWHZq.js";import"./useAnimationId-BNeCv6Sp.js";import"./dataEntryStyles-Ds7DtD-N.js";import"./Label-PRyCiySd.js";import"./Text-BTdnCmSc.js";import"./ZIndexLayer-BUNvczRu.js";import"./ActivePoints-DVydBgTT.js";import"./Dot-CTJjDk8P.js";import"./Symbols-BtEKL0aV.js";import"./symbol-DxJVzLq_.js";import"./activeStyles-hAU8Qw_o.js";import"./ErrorBarContext-D9_P9ZX_.js";import"./SetGraphicalItem-CKRZG9fB.js";import"./useIsDotOffScreen-C-41E0pb.js";import"./ActiveShapeUtils-D4ArpX6b.js";import"./useEffectiveDataKey-DQ9vzGsM.js";import"./CartesianAxis-EXg5IQ_s.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
