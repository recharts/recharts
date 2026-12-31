import{R as t}from"./iframe-CPvxloKG.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-ByjB8jSj.js";import{B as p}from"./BarChart-9mTR5Sh5.js";import{X as l}from"./XAxis-Bu78uszS.js";import{Y as h}from"./YAxis-B7pXQHo9.js";import{B as x}from"./Brush-DtTZ0zpJ.js";import{B as c}from"./Bar-B0gbu14A.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CX--t6wj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BPfGM0UO.js";import"./index-BMBjg64P.js";import"./index-CcGUBG9N.js";import"./RechartsWrapper-DxZ6nUDc.js";import"./axisSelectors-BpgMU7gT.js";import"./viewport-u_s62_-G.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Cy3yz5-h.js";import"./index-WCO87muc.js";import"./renderedTicksSlice-DG4Ub93x.js";import"./index-1BijX_WV.js";import"./fillDefinitions-upGl5Hwb.js";import"./CartesianChart-Cj66w-MQ.js";import"./chartDataContext-DSwiNLHn.js";import"./CategoricalChart-XY4ZGoR7.js";import"./CartesianAxis-C9jEP-ZJ.js";import"./tags-1ets24TJ.js";import"./Layer-D7t6myoG.js";import"./Text-CO5K6Qk9.js";import"./ZIndexLayer-DKLpy8s2.js";import"./Label-DX_dgRrz.js";import"./types-BoNRr0Gt.js";import"./getTicks-CyXwXNac.js";import"./zoomAnimationRegistry-Jgzp-3W-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CElVtopo.js";import"./Rectangle-C_UsxsLz.js";import"./useAnimationId-lwBtZNzD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DJTGawMb.js";import"./tooltipContext-DCYPnFiy.js";import"./ErrorBarContext-MrE16R4a.js";import"./activeRowSelectors-CDMr00vq.js";import"./activeStyles-DMMPTXcZ.js";import"./SetGraphicalItem-9U5XtdQh.js";import"./getZIndexFromUnknown-BUG0VYuz.js";import"./useEffectiveDataKey-BNZdDgw1.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
