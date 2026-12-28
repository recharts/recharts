import{r as f,R as e}from"./iframe-DY0cab1n.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BP-NEMMh.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-u6wS7RoV.js";import{C as k}from"./ComposedChart-CYXTAunr.js";import{X as K}from"./XAxis-l3egJzT5.js";import{L as v}from"./Legend-C3uBcWgs.js";import{B as a}from"./Bar-BE2hmteV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxsggmJ9.js";import"./get-DkFe6FfX.js";import"./Label-B6d5tSz2.js";import"./Text-DY_PIRYT.js";import"./ZIndexLayer-Cg8C5_HA.js";import"./index-DOFGIufZ.js";import"./index-3hk24qS7.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BD9dW03t.js";import"./redux-toolkit.esm-dKkD9Z5R.js";import"./zoomAnimationRegistry-B4s5ATPV.js";import"./renderedTicksSlice-D-RW7Qgb.js";import"./index-DJvkqKrB.js";import"./index-R6Nxc9Ds.js";import"./axisSelectors-BlqDqP4K.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BV3e1D9D.js";import"./tags-1ets24TJ.js";import"./Layer-CsDevnM-.js";import"./types-DiEhtpIb.js";import"./getTicks-BwDyCP0h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CAIaUiJ6.js";import"./index-C2_wYHP0.js";import"./fillDefinitions-lGOyA7Ua.js";import"./CartesianChart-7dLs5XKn.js";import"./chartDataContext-BhIvk1Uz.js";import"./CategoricalChart-CVjvgKoX.js";import"./Symbols-inzHy8iT.js";import"./symbol-DUTbga3W.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B4iKC0SC.js";import"./Rectangle-CY53MLcV.js";import"./useAnimationId-CBmBcdVN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CYihIWyy.js";import"./tooltipContext-CT16sEEQ.js";import"./ErrorBarContext-noxEElCD.js";import"./activeRowSelectors-C5SnDeQZ.js";import"./activeStyles-CgwPzNcT.js";import"./SetGraphicalItem-BXB5q6wi.js";import"./getZIndexFromUnknown-Dif43hqs.js";import"./useEffectiveDataKey-lgH-Pndi.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
