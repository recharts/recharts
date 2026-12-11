import{R as e}from"./iframe-LJm_XL5x.js";import{R as s}from"./zIndexSlice-6rLKyanl.js";import{C as p}from"./ComposedChart-BZkmuiPG.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-CAJ6gmcv.js";import{X as d}from"./XAxis-D_RxHks4.js";import{Y as l}from"./YAxis-DZPmYaaK.js";import{R as h}from"./ReferenceArea-DqAp97n0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca4pVK7J.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CkMArQBO.js";import"./index-Dye4ps4i.js";import"./index-78ZqCwxm.js";import"./RechartsWrapper-NRLibnW_.js";import"./axisSelectors-BS-XHQ3q.js";import"./polarAxisSelectors-RiOZSGh0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6M-Wf7MQ.js";import"./index-C7gxXl5e.js";import"./renderedTicksSlice-CQ346f-M.js";import"./index-DPl4MXck.js";import"./fillDefinitions-B3dkZxs5.js";import"./CartesianChart-BzTHTi0N.js";import"./chartDataContext-Bdn8FCFQ.js";import"./CategoricalChart-BQ_tS3Bp.js";import"./CartesianAxis-9nOCHKVh.js";import"./tags-1ets24TJ.js";import"./Layer-CDI8KSGp.js";import"./Text-CjgnWT2l.js";import"./ZIndexLayer-B7D9Ohhg.js";import"./Label-RWzVirRW.js";import"./types-D7w6TygR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-c06MnXFA.js";import"./useAnimationId-CogZaPwI.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
