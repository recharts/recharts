import{R as t}from"./iframe-B9x98kyL.js";import{w as p}from"./RechartsWrapper-DWtqnRJ2.js";import{R as a}from"./zIndexSlice-C9Sg6RIZ.js";import{C as n}from"./ComposedChart-4c5unyDD.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-D3RTOBR6.js";import{X as d}from"./XAxis-5jH3OitH.js";import{Y as h}from"./YAxis-Bu6uRj69.js";import{L as g}from"./Legend-BkJtRBYj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BtYbnG7z.js";import"./get-DkFe6FfX.js";import"./axisSelectors-2ZDkEPaY.js";import"./redux-toolkit.esm-DvZd1xfT.js";import"./index-DWxNT4rm.js";import"./index-DQJJZw9v.js";import"./polarAxisSelectors-CnZYiLEJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CGmLsEBA.js";import"./index-BuKkro4N.js";import"./renderedTicksSlice-gzfTiBsi.js";import"./index-D83kaZO4.js";import"./fillDefinitions-B5uzyCsA.js";import"./CartesianChart-BEzGjUgi.js";import"./chartDataContext-qlW3vvXs.js";import"./CategoricalChart-TGSsvZ0G.js";import"./getRadiusAndStrokeWidthFromDot-Y5i7jvMp.js";import"./Layer-BziRfAE6.js";import"./Curve-B1xfaxZq.js";import"./types-CGWWmsr6.js";import"./step-BB4Dnb2P.js";import"./path-BBMZd4YL.js";import"./useAnimationId-zUFXxFqW.js";import"./dataEntryStyles-DLjv2mDm.js";import"./Label-C0E0SyCP.js";import"./Text-ChZFacHW.js";import"./ZIndexLayer-B3kcx2fw.js";import"./ActivePoints-CtN9Y23S.js";import"./Dot-BEN0VgEd.js";import"./activeStyles-I2iwW0q9.js";import"./Symbols-DQtjnrZe.js";import"./symbol-a0Y6Qwbl.js";import"./ErrorBarContext-CquevCrp.js";import"./SetGraphicalItem-BZ8p_Cpj.js";import"./ActiveShapeUtils-BTBlecMw.js";import"./useEffectiveDataKey-0mySRWHN.js";import"./CartesianAxis-zbfi4IIV.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},gt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,gt as __namedExportsOrder,ht as default};
