import{R as e}from"./iframe-DabUWUn0.js";import{R as s}from"./zIndexSlice-BJf4LB8I.js";import{C as p}from"./ComposedChart-Bk6Fwvof.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-DFdWEzFy.js";import{X as d}from"./XAxis-S3XRKnUk.js";import{Y as l}from"./YAxis-BPwpNzP5.js";import{R as h}from"./ReferenceArea-DUscNdAS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CP-_Zx8e.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-aFg4f_oe.js";import"./index-DReIpD8-.js";import"./index-7BpXe_R1.js";import"./RechartsWrapper-y_6xbEW8.js";import"./axisSelectors-BFlwnFn8.js";import"./polarAxisSelectors-B7GeGqTo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-De5MHpkT.js";import"./index-CYy92Zzi.js";import"./renderedTicksSlice-Dr7IC7XW.js";import"./index-DR26ltC9.js";import"./fillDefinitions-CmW6Lr5C.js";import"./CartesianChart-Ao3cbRMz.js";import"./chartDataContext-raOMb37b.js";import"./CategoricalChart-CSqEWlkE.js";import"./CartesianAxis-BatTWWor.js";import"./tags-1ets24TJ.js";import"./Layer-BXURfu4H.js";import"./Text-o32KNi8l.js";import"./ZIndexLayer-s3kuAGpR.js";import"./Label-DVg1Hyrs.js";import"./types-Bmj7yXdv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-D3T5mvyr.js";import"./useAnimationId-mbFBB5hc.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
