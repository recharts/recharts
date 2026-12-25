import{R as e}from"./iframe-CyXca7uZ.js";import{R as m}from"./zIndexSlice-cBNp_1Al.js";import{C as s}from"./ComposedChart-BEc9pa6W.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D8n4a-9p.js";import{X as f}from"./XAxis-Bp0dZpyz.js";import{Y as l}from"./YAxis-C9NwZBhp.js";import{R as d}from"./ReferenceDot-DaVP--XB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-oLZPiW0R.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHSXzuIJ.js";import"./index-DDW9Caoa.js";import"./index-1pt2_A0w.js";import"./RechartsWrapper-DWaKDzz1.js";import"./axisSelectors-ZYxGY_UC.js";import"./polarAxisSelectors-dBEbGTcU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B7qC11tx.js";import"./index--RuheH4G.js";import"./renderedTicksSlice-BKpumRIA.js";import"./index-BN9vrIg3.js";import"./fillDefinitions-CeSRIWKA.js";import"./CartesianChart-CMSSiAQ5.js";import"./chartDataContext-zjdnhRJX.js";import"./CategoricalChart-Bh_Ie5Da.js";import"./CartesianAxis-C8TxjAoV.js";import"./tags-1ets24TJ.js";import"./Layer-DvQ9Ianf.js";import"./Text-G_1DxcV9.js";import"./ZIndexLayer-Bg3iQjMB.js";import"./Label-DPDfbe_w.js";import"./types-hWD8Lya1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-BzJc6zKJ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
