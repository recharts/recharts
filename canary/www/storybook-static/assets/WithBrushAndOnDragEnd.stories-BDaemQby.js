import{R as t}from"./iframe-B6H3bphw.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-J6Ddc4B9.js";import{B as p}from"./BarChart-COJEkjfC.js";import{X as l}from"./XAxis-DHpxDDqE.js";import{Y as h}from"./YAxis-CZ4qZtH5.js";import{B as x}from"./Brush-BFd7zJsh.js";import{B as c}from"./Bar-B59RpTvr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D3W1MoZg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CrNW_Pka.js";import"./index-7ythTWwE.js";import"./index-CKQTIciX.js";import"./RechartsWrapper-DpkwEj6E.js";import"./axisSelectors-mOZs4BA2.js";import"./polarAxisSelectors-C3tSrBxi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CwD4oQL-.js";import"./index-Dt7RZCgn.js";import"./renderedTicksSlice-DvqmGiCd.js";import"./index-BUKCsSym.js";import"./fillDefinitions-BQVlUd8F.js";import"./CartesianChart-ovhYKs8Y.js";import"./chartDataContext-Dq_yJGbk.js";import"./CategoricalChart-BmXx5Csf.js";import"./CartesianAxis-Bl-VEB1k.js";import"./tags-1ets24TJ.js";import"./Layer-BiZ52Bcs.js";import"./Text-avaXX_eO.js";import"./ZIndexLayer-DkCKluOn.js";import"./Label-Dq7RYP-P.js";import"./types-Cm_FJQL_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DefNvLNy.js";import"./Rectangle-BGKWef3p.js";import"./useAnimationId-BqCcgd1u.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-wgwY1PVx.js";import"./tooltipContext-N4BwME3m.js";import"./ErrorBarContext-BJndqQb5.js";import"./activeStyles-D7MF3caF.js";import"./SetGraphicalItem-CroY5ty6.js";import"./getZIndexFromUnknown-wZA-KSsI.js";import"./useEffectiveDataKey-Bwe9h3Y1.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
