import{R as e}from"./iframe-BLshPbUe.js";import{R as m}from"./zIndexSlice-DBHjarMw.js";import{C as s}from"./ComposedChart-B2MPJo8i.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Cz3rrol0.js";import{X as f}from"./XAxis-UEiETIgz.js";import{Y as l}from"./YAxis-D_wW-N1d.js";import{R as d}from"./ReferenceDot-DKpg--hN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUxpMbBo.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BlE1bh-7.js";import"./index-DAHkcMbD.js";import"./index-7kK9BJ-G.js";import"./RechartsWrapper-VGui9LlZ.js";import"./axisSelectors-Bw8Rxqew.js";import"./polarAxisSelectors-DG7qWJhz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CB2lyroi.js";import"./index-BmVAm137.js";import"./renderedTicksSlice-Dk2yr3c4.js";import"./index-CVOaKp7R.js";import"./fillDefinitions-BXs9Z_mN.js";import"./CartesianChart-Bcotk8SQ.js";import"./chartDataContext-j8ZlabqU.js";import"./CategoricalChart-yDMIRz-F.js";import"./CartesianAxis-7FgrTZOG.js";import"./tags-1ets24TJ.js";import"./Layer-DEH8wEnT.js";import"./Text-BEhXQO_G.js";import"./ZIndexLayer-BzIiOppS.js";import"./Label-BX_3bX4M.js";import"./types-BdDtt8Do.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-BF7i82of.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
