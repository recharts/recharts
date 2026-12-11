import{R as t}from"./iframe-BWevS_TS.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DG8K53HJ.js";import{B as p}from"./BarChart-_xMEf_jW.js";import{X as l}from"./XAxis-Cdt1K1s0.js";import{Y as h}from"./YAxis-CECXExmK.js";import{B as x}from"./Brush--OlSDnxy.js";import{B as c}from"./Bar-B5PDDKHb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BPdx5XS0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-pXEDhFJ4.js";import"./index-Crgmincx.js";import"./index-BmkroOeY.js";import"./RechartsWrapper-D1ytBsdG.js";import"./axisSelectors-D8B5ult-.js";import"./polarAxisSelectors-B8CbKkkI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-mFe1MuNo.js";import"./index-CIzUMCg5.js";import"./renderedTicksSlice-OiutOfMP.js";import"./index-C7741B9s.js";import"./fillDefinitions-DNSYyZx_.js";import"./CartesianChart-C3Ixkxoa.js";import"./chartDataContext-BgMqUNJw.js";import"./CategoricalChart-CXfN0p8Q.js";import"./CartesianAxis-85TXM9Ef.js";import"./tags-1ets24TJ.js";import"./Layer-1eodbSP9.js";import"./Text-bBLBVtCi.js";import"./ZIndexLayer-DuGq1c5M.js";import"./Label-vyM9HoKP.js";import"./types-B6ki1BYM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Da-oL8hN.js";import"./Rectangle-DXt_4f5p.js";import"./useAnimationId-kJe4Q-Qc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DnUjUbfs.js";import"./tooltipContext-D4wtU21U.js";import"./ErrorBarContext-CnDhT8Gs.js";import"./activeStyles-BG5QYXNK.js";import"./SetGraphicalItem-z1Bsj6eT.js";import"./getZIndexFromUnknown-CM_0UA_i.js";import"./useEffectiveDataKey-Bh6VsBT0.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
