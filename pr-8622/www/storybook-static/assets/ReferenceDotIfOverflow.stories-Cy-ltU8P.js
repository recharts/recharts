import{R as e}from"./iframe-DX1C031P.js";import{R as m}from"./zIndexSlice-ClgxFEjK.js";import{C as s}from"./ComposedChart-CHoQxLTv.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Y1GhtlQW.js";import{X as f}from"./XAxis-CkU9QqiF.js";import{Y as l}from"./YAxis-BwW2KKfZ.js";import{R as d}from"./ReferenceDot-DxaV18Gs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Do2sCwWs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C6eERoWM.js";import"./index-CEKXG0_t.js";import"./index-eMfV3nUA.js";import"./RechartsWrapper-BUMEj2zl.js";import"./axisSelectors-CEI7oiQA.js";import"./polarAxisSelectors-DlE1RMO-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-3l5KI9z8.js";import"./index-74kwM8Uf.js";import"./renderedTicksSlice-DmjfKYNA.js";import"./index-D2aMILWy.js";import"./fillDefinitions-BJIVAvqa.js";import"./CartesianChart-DLJKxMgv.js";import"./chartDataContext-DeBPoQjo.js";import"./CategoricalChart-DKvmrdoN.js";import"./CartesianAxis-jgzAUQDk.js";import"./tags-1ets24TJ.js";import"./Layer-DyYN9Jbv.js";import"./Text-Dhkt1ePX.js";import"./ZIndexLayer-Gqzmj7X0.js";import"./Label-D5jcQE2Y.js";import"./types-CoAU7pAj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-SQ5C3fcx.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
