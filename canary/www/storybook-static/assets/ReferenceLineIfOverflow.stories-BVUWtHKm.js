import{R as e}from"./iframe-Dw8bzkSQ.js";import{R as a}from"./zIndexSlice-DrjTJiM9.js";import{C as p}from"./ComposedChart-DIj5YIML.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CcUHZoYe.js";import{X as f}from"./XAxis-DAILV4nG.js";import{Y as l}from"./YAxis-cFeiFEv1.js";import{L as d}from"./Line-DOwKaaA5.js";import{R as h}from"./ReferenceLine-DqeC6tFr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DMXPRck4.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dd-zKfUs.js";import"./index-BXVUeLCq.js";import"./index-uuIs1xZ4.js";import"./RechartsWrapper-diq01je9.js";import"./axisSelectors-KCwYuGJx.js";import"./viewport-rLv-xDZ0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-YHS7---P.js";import"./index-DXokI6Tq.js";import"./renderedTicksSlice-DQKdu_17.js";import"./index-CgkXX_8I.js";import"./fillDefinitions-DR4C8lcF.js";import"./CartesianChart-DDJiaTaH.js";import"./chartDataContext-CW-sKWzs.js";import"./CategoricalChart-Dy915mOt.js";import"./getTicks-fDcik3lS.js";import"./Text-BD7rD0LV.js";import"./ZIndexLayer-Bc5IEwAB.js";import"./CartesianAxis-Bd_bIwps.js";import"./tags-1ets24TJ.js";import"./Layer-wpvEyzub.js";import"./Label-Bv59mBZH.js";import"./types-BWaKHFg9.js";import"./zoomAnimationRegistry-CG3cc9yK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-8MNNaZ6B.js";import"./step-DtX0Eu8y.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BmgJ-n0X.js";import"./dataEntryStyles-BXFQXUYy.js";import"./ActivePoints-DwTSElfA.js";import"./Dot-DEcd47wF.js";import"./Symbols-Db6bYi68.js";import"./symbol-0gFicM1g.js";import"./activeStyles-CMN4GWaI.js";import"./ErrorBarContext-Dn90pPJp.js";import"./SetGraphicalItem-KhHlDeRn.js";import"./useIsDotOffScreen-BV-aPgv3.js";import"./ActiveShapeUtils-D02Sh-hE.js";import"./useEffectiveDataKey-e1WTRTge.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,ue as __namedExportsOrder,xe as default};
