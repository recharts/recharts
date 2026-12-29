import{R as e}from"./iframe-BaRx6ZwK.js";import{R as p}from"./zIndexSlice-BN87_-2t.js";import{C as s}from"./ComposedChart-DonGi1Je.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-BMtCdRvG.js";import{X as d}from"./XAxis-mI0sj2og.js";import{Y as l}from"./YAxis-ZMR7EMsE.js";import{R as h}from"./ReferenceArea-DbBdZPEi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qm-ezMFS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RrZdwRSy.js";import"./index-CunurLVZ.js";import"./index-BLn5Si7Y.js";import"./RechartsWrapper-D_TIVfdx.js";import"./axisSelectors-DyIylT0q.js";import"./viewport-CJ9WkdAr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDZzFUFe.js";import"./index-xzMTSm_G.js";import"./renderedTicksSlice-DxvTxaw4.js";import"./index-Bfupvw30.js";import"./fillDefinitions-BzufqRlG.js";import"./CartesianChart-c-uAMO8E.js";import"./chartDataContext-DZq14Ug2.js";import"./CategoricalChart-DN5jUtqv.js";import"./getTicks-Bn41qLfT.js";import"./Text-DcEbS7pH.js";import"./ZIndexLayer-Byk6c16N.js";import"./CartesianAxis-Dlb6eFeH.js";import"./tags-1ets24TJ.js";import"./Layer-bSMHThbB.js";import"./Label-dNitBKq2.js";import"./types-BnsDMhmR.js";import"./zoomAnimationRegistry-DsOlRBPG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-B3i4Y1I9.js";import"./useAnimationId-DIS18GUB.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:o,within:x}=__STORYBOOK_MODULE_TEST__,oe={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(p,{width:"100%",height:500},e.createElement(s,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);o(await r("1900")).toBeInTheDocument(),o(await r("-950")).toBeInTheDocument()}},ne=["IfOverflow"];var n,a,i;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,ne as __namedExportsOrder,oe as default};
