import{R as e}from"./iframe-LJm_XL5x.js";import{R as a}from"./zIndexSlice-6rLKyanl.js";import{C as p}from"./ComposedChart-BZkmuiPG.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CAJ6gmcv.js";import{X as f}from"./XAxis-D_RxHks4.js";import{Y as l}from"./YAxis-DZPmYaaK.js";import{L as d}from"./Line-DI5_kghU.js";import{R as h}from"./ReferenceLine-BYlnxN2B.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca4pVK7J.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CkMArQBO.js";import"./index-Dye4ps4i.js";import"./index-78ZqCwxm.js";import"./RechartsWrapper-NRLibnW_.js";import"./axisSelectors-BS-XHQ3q.js";import"./polarAxisSelectors-RiOZSGh0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6M-Wf7MQ.js";import"./index-C7gxXl5e.js";import"./renderedTicksSlice-CQ346f-M.js";import"./index-DPl4MXck.js";import"./fillDefinitions-B3dkZxs5.js";import"./CartesianChart-BzTHTi0N.js";import"./chartDataContext-Bdn8FCFQ.js";import"./CategoricalChart-BQ_tS3Bp.js";import"./CartesianAxis-9nOCHKVh.js";import"./tags-1ets24TJ.js";import"./Layer-CDI8KSGp.js";import"./Text-CjgnWT2l.js";import"./ZIndexLayer-B7D9Ohhg.js";import"./Label-RWzVirRW.js";import"./types-D7w6TygR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DtVWIprs.js";import"./Curve-CZ7gvxYc.js";import"./step-DzcC7qAj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CogZaPwI.js";import"./dataEntryStyles-sLMHSwFd.js";import"./ActivePoints-CJVSbOUu.js";import"./Dot-2o6NG4JT.js";import"./activeStyles-BPUmxxEl.js";import"./Symbols-CKf5cCf5.js";import"./symbol-CCupY1QW.js";import"./ErrorBarContext-Bg-KNBEr.js";import"./SetGraphicalItem-ChCFU5uJ.js";import"./ActiveShapeUtils-CvjVjMX5.js";import"./useEffectiveDataKey-rPNB9WhR.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
