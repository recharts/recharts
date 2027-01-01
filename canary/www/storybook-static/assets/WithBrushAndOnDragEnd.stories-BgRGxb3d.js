import{R as t}from"./iframe-szo8iWiu.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D68Rm5K2.js";import{B as p}from"./BarChart-DGrR49jz.js";import{X as l}from"./XAxis-s9Z9qfBN.js";import{Y as h}from"./YAxis-BFLmruOn.js";import{B as x}from"./Brush-D5xpvuW9.js";import{B as c}from"./Bar-DbZzPdlh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C72q_1Pc.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-0Wg9nWPZ.js";import"./index-BLRPsrqJ.js";import"./index-uo-cacWz.js";import"./RechartsWrapper-Bln7Vcgn.js";import"./axisSelectors-Cs9Hl2gg.js";import"./viewport-CvRhHQ9Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DmwDcjxx.js";import"./index-CKCvb27o.js";import"./renderedTicksSlice-DudbI6FC.js";import"./index-BzNCdnFs.js";import"./fillDefinitions-GoLA9UzV.js";import"./CartesianChart-BIzRN9eB.js";import"./chartDataContext-4OXSMqPl.js";import"./CategoricalChart-CWnDII1r.js";import"./CartesianAxis-zIfqkTrz.js";import"./tags-1ets24TJ.js";import"./Layer-mIhGLQCx.js";import"./Text-BWtZ4f4D.js";import"./ZIndexLayer-CaX-YGj2.js";import"./Label-BA0ywvyG.js";import"./types-Do1RemAU.js";import"./getTicks-D7VfjnId.js";import"./zoomAnimationRegistry-Dq5BJzTA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-W5bepmKo.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C1melq9y.js";import"./Rectangle-BjHpr8zm.js";import"./useAnimationId-CZ1Z_3aC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CsvrZRDg.js";import"./tooltipContext-e1vTR39s.js";import"./ErrorBarContext-BH5aeO7R.js";import"./activeRowSelectors-BmGuYo1_.js";import"./activeStyles-CYy_R9Kv.js";import"./SetGraphicalItem-D0-qqwYx.js";import"./useEffectiveDataKey-BsRSUtUh.js";import"./combineBarPosition-CnaM2FdZ.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
