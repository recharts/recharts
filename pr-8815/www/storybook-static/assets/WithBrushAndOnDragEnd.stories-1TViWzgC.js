import{R as t}from"./iframe-yAMwKFAL.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-0O1khizf.js";import{B as p}from"./BarChart-DqlOkZ26.js";import{X as l}from"./XAxis-C7fIxb3S.js";import{Y as h}from"./YAxis-BySvucSa.js";import{B as x}from"./Brush-Df6Zl7KF.js";import{B as c}from"./Bar-Bdm2k6bC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsQDtgdr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-S-JQ95vU.js";import"./index-DbK1kh0x.js";import"./index-2o_a8RvH.js";import"./RechartsWrapper-BqBODq4w.js";import"./axisSelectors-B-ucrrh5.js";import"./polarAxisSelectors-sTuksrXG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Caj-8mkI.js";import"./index-4cNXvez4.js";import"./renderedTicksSlice-6prZkBPI.js";import"./index-BQwGApNX.js";import"./fillDefinitions-BdeChNG4.js";import"./CartesianChart-BOonDnhg.js";import"./chartDataContext-CNF4Rmtv.js";import"./CategoricalChart-C5LYTVub.js";import"./CartesianAxis-Dwv4Knue.js";import"./tags-1ets24TJ.js";import"./Layer-DlB3ubue.js";import"./Text-JqCGxyFX.js";import"./ZIndexLayer-Cw5UDhAM.js";import"./Label-Dvm2sYkh.js";import"./types-D2ICZOA2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-v0bt0Zqb.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C9gy5_-S.js";import"./Rectangle-CiljG891.js";import"./useAnimationId-DkqtBH4C.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bk5ckile.js";import"./tooltipContext-tADayLM9.js";import"./ErrorBarContext-BNA2tIdv.js";import"./activeRowSelectors-DQJzhNLp.js";import"./activeStyles-BK2toEUx.js";import"./SetGraphicalItem-DDTA3TVP.js";import"./getZIndexFromUnknown-DTSSruvL.js";import"./useEffectiveDataKey-DiJU7Xc-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
