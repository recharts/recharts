import{R as e}from"./iframe-CekOcZP8.js";import{R as s}from"./zIndexSlice-D9D_2f1H.js";import{C as p}from"./ComposedChart-CaObx2jT.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-D3wWnsjQ.js";import{X as d}from"./XAxis-C5CS1NuP.js";import{Y as l}from"./YAxis-BxAyR-QU.js";import{R as h}from"./ReferenceArea-Puy-hqme.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWrW-IRs.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DAzy1m0j.js";import"./index-BnJu_FZR.js";import"./index-DRL4FF5f.js";import"./RechartsWrapper-CYo7cc0c.js";import"./axisSelectors-Dpes7NFA.js";import"./polarAxisSelectors-CsWqGWux.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-N350MAYW.js";import"./index-C_J9lpAY.js";import"./index-DFBTtEvb.js";import"./renderedTicksSlice-CQQ6Sl1d.js";import"./index-BZ524oJn.js";import"./fillDefinitions-BCoQODNk.js";import"./CartesianChart-DC_hr9Ab.js";import"./chartDataContext--dr-CedO.js";import"./CategoricalChart-CdtHMHjF.js";import"./CartesianAxis-CFMn2lZW.js";import"./Layer-PDtSLnFK.js";import"./Text-BOHXrhQr.js";import"./ZIndexLayer-CgM6rRUd.js";import"./Label-BmTAxpyZ.js";import"./types-X6qrT8wD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Rectangle-B_WG0n20.js";import"./useAnimationId-D18zbABa.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
