import{R as e}from"./iframe-Bow5URDp.js";import{R as p}from"./zIndexSlice-4LtEBL3G.js";import{C as s}from"./ComposedChart-Bx_7FYy5.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-B1Hbf1yZ.js";import{X as d}from"./XAxis-p52gaetf.js";import{Y as l}from"./YAxis-Bg7UY89T.js";import{R as h}from"./ReferenceArea-DQMycdxX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Opb9jdW2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-AYy3LSko.js";import"./index-CBRkud_o.js";import"./index-BXc8X2xP.js";import"./RechartsWrapper-CxTpru01.js";import"./axisSelectors-GhFqvxCH.js";import"./viewport-G0s3x76o.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-xLH10JPE.js";import"./index-DrTZG2Lp.js";import"./renderedTicksSlice-DxGJelBB.js";import"./index-BTD9yWSb.js";import"./fillDefinitions-aX1GEwqr.js";import"./CartesianChart-FdqIztZG.js";import"./chartDataContext-kdnKOsIq.js";import"./CategoricalChart-gsKXuRHX.js";import"./getTicks-BTRSiWZT.js";import"./Text-CQXbbK7g.js";import"./ZIndexLayer-B__Yo06c.js";import"./CartesianAxis-COgq7PRg.js";import"./tags-1ets24TJ.js";import"./Layer-b_A2lUDj.js";import"./Label-iWtLBzh8.js";import"./types-B-zyuK0O.js";import"./zoomAnimationRegistry-DNVT_S_f.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-xkXJdxO3.js";import"./useAnimationId-CiHz7TpG.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:o,within:x}=__STORYBOOK_MODULE_TEST__,oe={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(p,{width:"100%",height:500},e.createElement(s,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);o(await r("1900")).toBeInTheDocument(),o(await r("-950")).toBeInTheDocument()}},ne=["IfOverflow"];var n,a,i;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
