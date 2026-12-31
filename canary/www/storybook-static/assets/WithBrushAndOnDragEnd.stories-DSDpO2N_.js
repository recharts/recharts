import{R as t}from"./iframe-Dw8bzkSQ.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DrjTJiM9.js";import{B as p}from"./BarChart-2mh7qMyu.js";import{X as l}from"./XAxis-DAILV4nG.js";import{Y as h}from"./YAxis-cFeiFEv1.js";import{B as x}from"./Brush-Bp0OGD5O.js";import{B as c}from"./Bar-DKfJOMBt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DMXPRck4.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dd-zKfUs.js";import"./index-BXVUeLCq.js";import"./index-uuIs1xZ4.js";import"./RechartsWrapper-diq01je9.js";import"./axisSelectors-KCwYuGJx.js";import"./viewport-rLv-xDZ0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-YHS7---P.js";import"./index-DXokI6Tq.js";import"./renderedTicksSlice-DQKdu_17.js";import"./index-CgkXX_8I.js";import"./fillDefinitions-DR4C8lcF.js";import"./CartesianChart-DDJiaTaH.js";import"./chartDataContext-CW-sKWzs.js";import"./CategoricalChart-Dy915mOt.js";import"./CartesianAxis-Bd_bIwps.js";import"./tags-1ets24TJ.js";import"./Layer-wpvEyzub.js";import"./Text-BD7rD0LV.js";import"./ZIndexLayer-Bc5IEwAB.js";import"./Label-Bv59mBZH.js";import"./types-BWaKHFg9.js";import"./getTicks-fDcik3lS.js";import"./zoomAnimationRegistry-CG3cc9yK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BXFQXUYy.js";import"./Rectangle-TLEHolbl.js";import"./useAnimationId-BmgJ-n0X.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D02Sh-hE.js";import"./tooltipContext-DMsldXkb.js";import"./ErrorBarContext-Dn90pPJp.js";import"./activeRowSelectors-B9JQZ2tZ.js";import"./activeStyles-CMN4GWaI.js";import"./SetGraphicalItem-KhHlDeRn.js";import"./getZIndexFromUnknown-1bzOs9Oe.js";import"./useEffectiveDataKey-e1WTRTge.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
