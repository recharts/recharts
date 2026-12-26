import{R as t}from"./iframe-Dgn5DCJH.js";import{D as p}from"./RechartsWrapper-CEkfW5RD.js";import{R as a}from"./zIndexSlice-QqS8Z36Y.js";import{C as n}from"./ComposedChart-FE6ZpSHp.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-C-e1Y-MZ.js";import{X as d}from"./XAxis-CfRLXq_w.js";import{Y as h}from"./YAxis-ZWcbrHis.js";import{L as g}from"./Legend-C4yIWY8I.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeXaPGxs.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B9bhl8ee.js";import"./redux-toolkit.esm-C7nXmpXI.js";import"./index-CqO9CyqD.js";import"./index-DTNA8n4w.js";import"./polarAxisSelectors-C7bpG1p9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJ66e0tx.js";import"./index-Dac3IUzf.js";import"./renderedTicksSlice-IsYz7uTL.js";import"./index-Ce3lO8U-.js";import"./fillDefinitions-CHnWZbRz.js";import"./CartesianChart-B85Ek9nY.js";import"./chartDataContext-D2GTyuwe.js";import"./CategoricalChart-Cuyj_b8v.js";import"./once-Cymp7K-m.js";import"./Layer-CZaJJLMf.js";import"./Curve-CCiI2tFT.js";import"./types-BOPncRt_.js";import"./step-D3w8or4a.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DB7n3xZ3.js";import"./useAnimationId-B6YM9eS-.js";import"./dataEntryStyles-CpiJPW2R.js";import"./Label-Cmtn2BVM.js";import"./Text-CMQp06--.js";import"./ZIndexLayer-ByUQiM3v.js";import"./ActivePoints-D37-7lx7.js";import"./Dot-DphKXAm8.js";import"./Symbols-BtHEm_In.js";import"./symbol-CYjg7WF2.js";import"./activeStyles-BybyUknK.js";import"./ErrorBarContext-BQT3zfSk.js";import"./SetGraphicalItem-BAic15dH.js";import"./useIsDotOffScreen-BjN8S2dC.js";import"./ActiveShapeUtils-BXoyLVpv.js";import"./useEffectiveDataKey-Cv0VucTn.js";import"./CartesianAxis-BhlMQfNl.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},lt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'useOffset',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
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
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,lt as __namedExportsOrder,ct as default};
