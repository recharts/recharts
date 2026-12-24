import{R as e}from"./iframe-BrwD7VL1.js";import{R as s}from"./zIndexSlice-Dkz3RPra.js";import{C as p}from"./ComposedChart-DtLkBira.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-CIohFBts.js";import{X as d}from"./XAxis-TRmuG0in.js";import{Y as l}from"./YAxis-DQR5-Dbl.js";import{R as h}from"./ReferenceArea-CpyeIlKp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyQuPILk.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BpJZFBiT.js";import"./index-DIgbYwKr.js";import"./index-Bkqy16mo.js";import"./RechartsWrapper-DGJ02D2k.js";import"./axisSelectors-Cpa_5CxL.js";import"./polarAxisSelectors-BSYneAdR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-i0ek6Yyo.js";import"./index-CR6mh7lb.js";import"./renderedTicksSlice-D2ORdcs2.js";import"./index-Bc_IVlzG.js";import"./fillDefinitions-Cz8-52ry.js";import"./CartesianChart-BY6P6BiS.js";import"./chartDataContext-Cy89RyWe.js";import"./CategoricalChart-Ddt3TwNk.js";import"./CartesianAxis-CNOlGigt.js";import"./tags-1ets24TJ.js";import"./Layer-BkVkphAn.js";import"./Text-fWyIcJ8J.js";import"./ZIndexLayer-BUugYgxK.js";import"./Label-jUeoTtnK.js";import"./types-BJSyXHC3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-C_Ypj2KO.js";import"./useAnimationId-CuQ2xbby.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
