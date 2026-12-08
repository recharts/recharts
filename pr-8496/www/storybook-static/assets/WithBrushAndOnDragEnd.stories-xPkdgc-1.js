import{R as t}from"./iframe-CN1AN5LN.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-u05u7zAi.js";import{B as p}from"./BarChart-eIC95y2u.js";import{X as l}from"./XAxis-Dzr83kff.js";import{Y as h}from"./YAxis-vCX8Ovof.js";import{B as x}from"./Brush-ByfKLed7.js";import{B as c}from"./Bar-D9FtC-kk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch6fsWyB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-_krlryYS.js";import"./index-BFxi70_K.js";import"./index-ChjBmVAs.js";import"./RechartsWrapper-caiRhx8t.js";import"./axisSelectors-DFZHyQN7.js";import"./polarAxisSelectors-COjKdOB9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bz2NuVzq.js";import"./index-Bsl33Ncu.js";import"./index-Bj72rJ_c.js";import"./renderedTicksSlice-DMvQ_UGh.js";import"./index-P2TJPk7Q.js";import"./fillDefinitions-DFshyZ7S.js";import"./CartesianChart-BObbz6e9.js";import"./chartDataContext-CpduDtRM.js";import"./CategoricalChart-DC0axVxv.js";import"./CartesianAxis-BQzs2wYB.js";import"./Layer-1pa3JOrD.js";import"./Text-Cd0WE1dY.js";import"./ZIndexLayer-XpVD8vUr.js";import"./Label-CC56Cfht.js";import"./types-BfiIc7IO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-B8XGJmY0.js";import"./Rectangle-D6Scz5M2.js";import"./useAnimationId-DxH4j14V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B6RjXd91.js";import"./tooltipContext-CSw4J4n-.js";import"./ErrorBarContext-F95h76mJ.js";import"./activeStyles-BEuBhzNv.js";import"./SetGraphicalItem-DGfsJQNT.js";import"./getZIndexFromUnknown-DqZbnhwk.js";import"./useEffectiveDataKey-BFlRa3ST.js";import"./useZoomAwareAnimation-lyJfk_DZ.js";import"./omit-D0xJ87rg.js";import"./isArguments-CNxgmk--.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,pt as __namedExportsOrder,st as default};
