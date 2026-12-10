import{R as t}from"./iframe-CUqUbypN.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-lC-_4PIL.js";import{B as p}from"./BarChart-BA9KbBJO.js";import{X as l}from"./XAxis-Bw2ULL2n.js";import{Y as h}from"./YAxis-BeusLg1P.js";import{B as x}from"./Brush-CS82fZaY.js";import{B as c}from"./Bar-DAjgWT0F.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CuxzPoai.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CF3XCepy.js";import"./index-Be0ChJgE.js";import"./index-CakDLVN9.js";import"./RechartsWrapper-DbmU80Rr.js";import"./axisSelectors-C1s2Rc9T.js";import"./polarAxisSelectors-B640eVEr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C1dbBySf.js";import"./index-BIIjk4Mw.js";import"./renderedTicksSlice-C_aymDY6.js";import"./index-E4o02hlo.js";import"./fillDefinitions-Je4cSJw2.js";import"./CartesianChart-Dxg8urf9.js";import"./chartDataContext-lgh5OIAI.js";import"./CategoricalChart-BWOx6MaM.js";import"./CartesianAxis-LEAmvGk9.js";import"./tags-1ets24TJ.js";import"./Layer-8rtJ-vac.js";import"./Text-cDvGv4tx.js";import"./ZIndexLayer-cTNMPcUz.js";import"./Label-B1xfWxoz.js";import"./types-DJz07Q7u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-EPaO6kc6.js";import"./Rectangle-NbDRa27_.js";import"./useAnimationId-OKdHl6Hy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DVsqctSl.js";import"./tooltipContext-DYV9-dMn.js";import"./ErrorBarContext-OyZA6WIG.js";import"./activeStyles-d8E7sJJH.js";import"./SetGraphicalItem-DXjXqKG7.js";import"./getZIndexFromUnknown-KsHLI01N.js";import"./useEffectiveDataKey-DN_0lQoy.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
