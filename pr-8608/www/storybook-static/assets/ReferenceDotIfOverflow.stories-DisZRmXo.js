import{R as e}from"./iframe-l25xA_-Q.js";import{R as m}from"./zIndexSlice-DJs9DZNb.js";import{C as s}from"./ComposedChart-DEOu3Kx8.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DyJFmOHq.js";import{X as f}from"./XAxis-BgFpB8C_.js";import{Y as l}from"./YAxis-CgJAv6An.js";import{R as d}from"./ReferenceDot-BmIqq5Lq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9ppjGXT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B-ty8LzY.js";import"./index-B63a9zC6.js";import"./index-Dkz29XxM.js";import"./RechartsWrapper-RLsDUIUB.js";import"./axisSelectors-BdX5h_6K.js";import"./polarAxisSelectors-CRl2OgMo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D_VKHUi1.js";import"./index-CdaL8ncn.js";import"./renderedTicksSlice-1SMqkP4B.js";import"./index-BrmzQ4Qj.js";import"./fillDefinitions-BMX_xVYv.js";import"./CartesianChart-D71nIOnh.js";import"./chartDataContext-DysbXwxM.js";import"./CategoricalChart-BKySSQmv.js";import"./CartesianAxis-BTl06NAI.js";import"./tags-1ets24TJ.js";import"./Layer-BTKKQllw.js";import"./Text-B7Zh-jnW.js";import"./ZIndexLayer-Brg8baS6.js";import"./Label-B2JfdqQ4.js";import"./types-DGciVoIG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-a6E9kAbn.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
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
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
