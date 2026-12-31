import{R as e}from"./iframe-CPvxloKG.js";import{R as p}from"./zIndexSlice-ByjB8jSj.js";import{C as s}from"./ComposedChart-Ch7c-5L2.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-ChE8RUYc.js";import{X as d}from"./XAxis-Bu78uszS.js";import{Y as l}from"./YAxis-B7pXQHo9.js";import{R as h}from"./ReferenceArea-D8cYVb58.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CX--t6wj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BPfGM0UO.js";import"./index-BMBjg64P.js";import"./index-CcGUBG9N.js";import"./RechartsWrapper-DxZ6nUDc.js";import"./axisSelectors-BpgMU7gT.js";import"./viewport-u_s62_-G.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Cy3yz5-h.js";import"./index-WCO87muc.js";import"./renderedTicksSlice-DG4Ub93x.js";import"./index-1BijX_WV.js";import"./fillDefinitions-upGl5Hwb.js";import"./CartesianChart-Cj66w-MQ.js";import"./chartDataContext-DSwiNLHn.js";import"./CategoricalChart-XY4ZGoR7.js";import"./getTicks-CyXwXNac.js";import"./Text-CO5K6Qk9.js";import"./ZIndexLayer-DKLpy8s2.js";import"./CartesianAxis-C9jEP-ZJ.js";import"./tags-1ets24TJ.js";import"./Layer-D7t6myoG.js";import"./Label-DX_dgRrz.js";import"./types-BoNRr0Gt.js";import"./zoomAnimationRegistry-Jgzp-3W-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-C_UsxsLz.js";import"./useAnimationId-lwBtZNzD.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:o,within:x}=__STORYBOOK_MODULE_TEST__,oe={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(p,{width:"100%",height:500},e.createElement(s,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);o(await r("1900")).toBeInTheDocument(),o(await r("-950")).toBeInTheDocument()}},ne=["IfOverflow"];var n,a,i;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
