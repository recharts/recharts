import{R as e}from"./iframe-DjEsjjeD.js";import{R as p}from"./zIndexSlice-BUN22SHM.js";import{C as s}from"./ComposedChart-RKedjzIF.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-xtCQUxNa.js";import{X as d}from"./XAxis-DrBOxCES.js";import{Y as l}from"./YAxis-DrwgToh-.js";import{R as h}from"./ReferenceArea-0F6KWYzy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-By7U30fT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DGkSKs_N.js";import"./index-51nmizKt.js";import"./index-CJ4Ofh12.js";import"./RechartsWrapper-BmoaZIPh.js";import"./axisSelectors-DX_YMat_.js";import"./viewport-D0pbKgUB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CMN38QhF.js";import"./index-C2lj20R4.js";import"./renderedTicksSlice-D8hDfe74.js";import"./index-_eoJPofn.js";import"./fillDefinitions-1_vbh9cH.js";import"./CartesianChart-QXeQMyHb.js";import"./chartDataContext-C8ZKTd_y.js";import"./CategoricalChart-fvQthSBq.js";import"./getTicks-BLh4-UMa.js";import"./Text-C7USCPSF.js";import"./ZIndexLayer-DEaP-Hlr.js";import"./CartesianAxis-DNSV1HQW.js";import"./tags-1ets24TJ.js";import"./Layer-CmKqPBI7.js";import"./Label-CpPUBAdY.js";import"./types-DkM8krWp.js";import"./zoomAnimationRegistry-ClUZOoCR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-yNf9xGmb.js";import"./useAnimationId-DtKP4ECr.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:o,within:x}=__STORYBOOK_MODULE_TEST__,oe={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(p,{width:"100%",height:500},e.createElement(s,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);o(await r("1900")).toBeInTheDocument(),o(await r("-950")).toBeInTheDocument()}},ne=["IfOverflow"];var n,a,i;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
