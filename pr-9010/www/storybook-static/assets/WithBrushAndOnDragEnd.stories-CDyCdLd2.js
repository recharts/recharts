import{R as t}from"./iframe-CSijFwV3.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Dw-7aQJV.js";import{B as p}from"./BarChart-BDI01iOm.js";import{X as l}from"./XAxis-CHM91RyJ.js";import{Y as h}from"./YAxis-7JbDs8sP.js";import{B as x}from"./Brush-BBqhH8dz.js";import{B as c}from"./Bar-k9ieqqiH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-tis3psYp.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Du81hOmP.js";import"./index-BhyJh3s1.js";import"./index-Dbs69KU0.js";import"./RechartsWrapper-nejAiWbv.js";import"./axisSelectors-3wJu5_mf.js";import"./viewport-BDfKbzUs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-AkOdXOtE.js";import"./index-B-1k-TXL.js";import"./renderedTicksSlice-CIXDMRBi.js";import"./index-CBV8dz36.js";import"./fillDefinitions-C4k5lcg5.js";import"./CartesianChart-Cy8AIt4g.js";import"./chartDataContext-Bp2CTJcs.js";import"./CategoricalChart-nnDLH4mW.js";import"./CartesianAxis-Bh1sABIM.js";import"./tags-1ets24TJ.js";import"./Layer-CVCk8XjY.js";import"./Text-Aekqp0QS.js";import"./ZIndexLayer-BPGJn1pO.js";import"./Label-JYxfgNKl.js";import"./types-RsWW5nZc.js";import"./getTicks-BD3evxjE.js";import"./zoomAnimationRegistry-DPNbWwa9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-B11JUXh_.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-IuV3p9JX.js";import"./Rectangle-Bn5ttyn-.js";import"./useAnimationId-DpeMZ_G-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dqvagd2a.js";import"./tooltipContext-Bjwbqmxn.js";import"./ErrorBarContext-DTzss2qQ.js";import"./activeRowSelectors-CUVY0YUc.js";import"./activeStyles-DQncVUeJ.js";import"./SetGraphicalItem-DzEyt2KM.js";import"./useEffectiveDataKey-CX-CEsuD.js";import"./combineBarPosition-CoynLmB0.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ct as __namedExportsOrder,xt as default};
