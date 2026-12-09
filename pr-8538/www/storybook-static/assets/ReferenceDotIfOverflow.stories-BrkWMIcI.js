import{R as e}from"./iframe-B3LSQdpQ.js";import{R as m}from"./zIndexSlice-CK00FNt_.js";import{C as s}from"./ComposedChart-BSb2XBCz.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BhnxtSda.js";import{X as f}from"./XAxis-CWy95tc1.js";import{Y as l}from"./YAxis-CLwwTueh.js";import{R as d}from"./ReferenceDot-D9t-ilUg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dSUr9fDv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Fp8_sSco.js";import"./index-DL9ZzExH.js";import"./index-BVl9XFz5.js";import"./RechartsWrapper-DtkpZqot.js";import"./axisSelectors-B20kRv58.js";import"./polarAxisSelectors-CJsdd9_1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DcTR9D5U.js";import"./index-BiUQOF8R.js";import"./renderedTicksSlice-Bu2khvFw.js";import"./index-DsFs3qvB.js";import"./fillDefinitions-BdMykd36.js";import"./CartesianChart-DiRudRrk.js";import"./chartDataContext-sf_rSMMK.js";import"./CategoricalChart-U6sFsHXS.js";import"./CartesianAxis-DtMdGMb8.js";import"./tags-1ets24TJ.js";import"./Layer-CJiz9fOk.js";import"./Text-BJTf-9vI.js";import"./ZIndexLayer-BkJGoYEE.js";import"./Label-De9GLug1.js";import"./types-D-ZaPEur.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-Du0mU9It.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
