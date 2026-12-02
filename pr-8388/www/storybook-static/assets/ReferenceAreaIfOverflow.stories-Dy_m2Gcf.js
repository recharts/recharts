import{R as e}from"./iframe-Bhv6Ivh7.js";import{R as s}from"./zIndexSlice-BGSrxzSL.js";import{C as p}from"./ComposedChart-duUY7vTW.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-D2oYkpx9.js";import{X as d}from"./XAxis-Dcx-PX5p.js";import{Y as l}from"./YAxis-Dslsy9w_.js";import{R as h}from"./ReferenceArea-Bu9KCPLz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Tf2BE905.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BGvj3TY7.js";import"./index-C3D7TXBy.js";import"./index-CHwuv0yx.js";import"./RechartsWrapper-n7CwVPln.js";import"./axisSelectors-Dm9VYkR7.js";import"./polarAxisSelectors-Cru3LNIP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DflXTVq6.js";import"./index-CeZtjNrb.js";import"./index-B9u6GPar.js";import"./renderedTicksSlice-DaEfy1Xx.js";import"./index-4biOgprN.js";import"./fillDefinitions-Ny-dxqLg.js";import"./CartesianChart-dY9s-Snj.js";import"./chartDataContext-DGESNEbp.js";import"./CategoricalChart-CU7aXLtC.js";import"./CartesianAxis-D0GMwyVk.js";import"./Layer-BbisCJki.js";import"./Text-D09zj_Nf.js";import"./ZIndexLayer-DjHEC3xF.js";import"./Label-vTO5h2mE.js";import"./types-PXk-_FJK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Rectangle-Dve_VHES.js";import"./useAnimationId-ChmYqMUR.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
