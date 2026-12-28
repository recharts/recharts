import{R as e}from"./iframe-CUSbe4ub.js";import{R as p}from"./zIndexSlice-CmOK1ko4.js";import{C as s}from"./ComposedChart-jbsJAa57.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-CrWt-w08.js";import{X as d}from"./XAxis-DEcKYjCp.js";import{Y as l}from"./YAxis-0k1mqaAB.js";import{R as h}from"./ReferenceArea-5Jqe1yXt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNeuKUJg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Cx3BSvZP.js";import"./index-D6pWpHmo.js";import"./index-2Ok4B1y0.js";import"./RechartsWrapper-Baj-kcT7.js";import"./axisSelectors-THeD19Vk.js";import"./viewport-EGRatTMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Uo9hPPmG.js";import"./index-CYodIYeE.js";import"./renderedTicksSlice-D2_HoRCa.js";import"./index-DzguIo3E.js";import"./fillDefinitions-c94fQWpS.js";import"./CartesianChart-DtYXhfla.js";import"./chartDataContext-JTrCRj9k.js";import"./CategoricalChart-BQicrq7H.js";import"./getTicks-B8mudKBU.js";import"./Text-u32TAiX6.js";import"./ZIndexLayer-CsOstTOs.js";import"./CartesianAxis-CEj2rZTo.js";import"./tags-1ets24TJ.js";import"./Layer-i2wq7CbD.js";import"./Label-BYo66Wkp.js";import"./types-Dkq0YXSG.js";import"./zoomAnimationRegistry-CYFkgqBu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-BYp3zzqw.js";import"./useAnimationId-U0Eh2UHC.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:o,within:x}=__STORYBOOK_MODULE_TEST__,oe={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(p,{width:"100%",height:500},e.createElement(s,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);o(await r("1900")).toBeInTheDocument(),o(await r("-950")).toBeInTheDocument()}},ne=["IfOverflow"];var n,a,i;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
