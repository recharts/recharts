import{R as t}from"./iframe-CnoVd_8e.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Zsyf6swR.js";import{B as p}from"./BarChart-BkXEuPdo.js";import{X as l}from"./XAxis-CY_C3YBd.js";import{Y as h}from"./YAxis-jpFlTFqg.js";import{B as x}from"./Brush-Ds58NHpJ.js";import{B as c}from"./Bar-8EI-x7tD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7nEj3Xv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DAu7biLL.js";import"./index-CAxsfznq.js";import"./index-B0TanY0E.js";import"./RechartsWrapper-CrBt6PjW.js";import"./axisSelectors-DGvmxJ2s.js";import"./polarAxisSelectors-CQRc8i_v.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CnsImnS_.js";import"./index-JhRc-Dut.js";import"./renderedTicksSlice-mGaxcpmH.js";import"./index-CHGYsvNW.js";import"./fillDefinitions-CEDcx9Jm.js";import"./CartesianChart-CeYrP8L5.js";import"./chartDataContext-DGDwMPv6.js";import"./CategoricalChart-BY9KjObd.js";import"./CartesianAxis-u5isw9DY.js";import"./tags-1ets24TJ.js";import"./Layer-CqI3KvzE.js";import"./Text-D50O3KIC.js";import"./ZIndexLayer-XYclabAE.js";import"./Label-POoquyfE.js";import"./types-BgHvzLmR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Oq3eRI_q.js";import"./Rectangle-6QG1om1V.js";import"./useAnimationId-3kdzpKml.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DJOdCboD.js";import"./tooltipContext-DUlIkY4M.js";import"./ErrorBarContext-B66qZHVD.js";import"./activeStyles-BesdWYZG.js";import"./SetGraphicalItem-BjgLSmkp.js";import"./getZIndexFromUnknown-Cxp7adqR.js";import"./useEffectiveDataKey-G4F1w6ib.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
