import{R as t}from"./iframe-LJm_XL5x.js";import{x as a}from"./RechartsWrapper-NRLibnW_.js";import{R as p}from"./zIndexSlice-6rLKyanl.js";import{C as n}from"./ComposedChart-BZkmuiPG.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DI5_kghU.js";import{X as l}from"./XAxis-D_RxHks4.js";import{Y as h}from"./YAxis-DZPmYaaK.js";import{L as c}from"./Legend-D1xKaqka.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca4pVK7J.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BS-XHQ3q.js";import"./redux-toolkit.esm-CkMArQBO.js";import"./index-Dye4ps4i.js";import"./index-78ZqCwxm.js";import"./polarAxisSelectors-RiOZSGh0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6M-Wf7MQ.js";import"./index-C7gxXl5e.js";import"./renderedTicksSlice-CQ346f-M.js";import"./index-DPl4MXck.js";import"./fillDefinitions-B3dkZxs5.js";import"./CartesianChart-BzTHTi0N.js";import"./chartDataContext-Bdn8FCFQ.js";import"./CategoricalChart-BQ_tS3Bp.js";import"./getRadiusAndStrokeWidthFromDot-DtVWIprs.js";import"./Layer-CDI8KSGp.js";import"./Curve-CZ7gvxYc.js";import"./types-D7w6TygR.js";import"./step-DzcC7qAj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CogZaPwI.js";import"./dataEntryStyles-sLMHSwFd.js";import"./Label-RWzVirRW.js";import"./Text-CjgnWT2l.js";import"./ZIndexLayer-B7D9Ohhg.js";import"./ActivePoints-CJVSbOUu.js";import"./Dot-2o6NG4JT.js";import"./activeStyles-BPUmxxEl.js";import"./Symbols-CKf5cCf5.js";import"./symbol-CCupY1QW.js";import"./ErrorBarContext-Bg-KNBEr.js";import"./SetGraphicalItem-ChCFU5uJ.js";import"./ActiveShapeUtils-CvjVjMX5.js";import"./useEffectiveDataKey-rPNB9WhR.js";import"./CartesianAxis-9nOCHKVh.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
