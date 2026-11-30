import{R as t}from"./iframe-CyvoaI2f.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CGdKvN4K.js";import{B as p}from"./BarChart-33TW56Uo.js";import{X as l}from"./XAxis-O1fRNMI6.js";import{Y as h}from"./YAxis-vhqD3-qA.js";import{B as x}from"./Brush-EnRocyh3.js";import{B as c}from"./Bar-CyNCkQ4G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B3P8KgWf.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BqO2-zUB.js";import"./index-DbPkahKc.js";import"./index-CEkrjN3B.js";import"./RechartsWrapper-Ivm-EEpG.js";import"./axisSelectors-BEIGaEfo.js";import"./polarAxisSelectors-BngJLi7e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnODAJH8.js";import"./index-DkLM7zWQ.js";import"./index-CQdWwqEM.js";import"./renderedTicksSlice-DBzrDIdk.js";import"./index-BH-KSbeg.js";import"./fillDefinitions-2Zv1ZAWC.js";import"./CartesianChart-Blj9tGXq.js";import"./chartDataContext-DFHOgXkE.js";import"./CategoricalChart-C9EtXMgw.js";import"./CartesianAxis-_1UlOf_k.js";import"./Layer-CYobZGeM.js";import"./Text-C43DqgnQ.js";import"./ZIndexLayer-C9S8FOQB.js";import"./Label-CkoehWAX.js";import"./types-BBMl7UTi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-BFDD8TpH.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BKpTv3U4.js";import"./useAnimationId-B-7ZAcIp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJVSDH9z.js";import"./tooltipContext-BX4VHI4N.js";import"./ErrorBarContext-DbtUG1lq.js";import"./activeStyles-zCSCKdVv.js";import"./SetGraphicalItem-gL808_3Y.js";import"./getZIndexFromUnknown-KpmqXaWj.js";import"./useEffectiveDataKey-RWOyBAqL.js";import"./omit-Bv9q-KhU.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
