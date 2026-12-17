import{R as t}from"./iframe-ClfZGAGh.js";import{x as a}from"./RechartsWrapper-BPh3g9zC.js";import{R as p}from"./zIndexSlice-DzENNL4S.js";import{C as n}from"./ComposedChart-C1nAIbT1.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Cdn6bplE.js";import{X as l}from"./XAxis-DCjGjlyK.js";import{Y as h}from"./YAxis-ia1be_9Y.js";import{L as c}from"./Legend-DfDOOqJ8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DZoHM_QC.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D6JpzjkB.js";import"./redux-toolkit.esm-BylWotDw.js";import"./index--vDfkxhL.js";import"./index-BaLTIQJe.js";import"./polarAxisSelectors-DL9zz0kC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BsiJjJfG.js";import"./index-BSFR9wmR.js";import"./renderedTicksSlice-BLhop1xE.js";import"./index-Bm7DGHMG.js";import"./fillDefinitions-BVFAy2S9.js";import"./CartesianChart-CMrkHmmG.js";import"./chartDataContext-DbOyPIln.js";import"./CategoricalChart-D1bJuJK8.js";import"./getMaxDotSize-DtcP7uwa.js";import"./dataEntryStyles-VkQ1aJIR.js";import"./Label-D_6lcXmE.js";import"./Text-QHAWJGml.js";import"./ZIndexLayer-B08esXM-.js";import"./Layer-D3LppnWB.js";import"./Curve-DBJGg72b.js";import"./types-BFL--gMN.js";import"./step-GPbOK6PF.js";import"./path-BBMZd4YL.js";import"./useAnimationId-4aAS0O00.js";import"./ActivePoints-C1jTqLsA.js";import"./Dot-De6zQyGd.js";import"./Symbols-CdMWOvUM.js";import"./symbol-DczwyY8m.js";import"./activeStyles-WEVo2V_H.js";import"./ErrorBarContext-DLeIDzIf.js";import"./SetGraphicalItem-DoDjfM1g.js";import"./ActiveShapeUtils-BSWFCS3p.js";import"./useEffectiveDataKey-C0CJACFE.js";import"./CartesianAxis-DLsZwyxR.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
