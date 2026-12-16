import{r as f,R as e}from"./iframe-BIhbIIO3.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CPf8e2EP.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-K47-P8dZ.js";import{C as k}from"./ComposedChart-CXLfpl9s.js";import{X as K}from"./XAxis-BdLGtB_M.js";import{L as v}from"./Legend-5hnu1e04.js";import{B as a}from"./Bar-CPAY9AJE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWmQZNrv.js";import"./get-DkFe6FfX.js";import"./Label-D3wp83bo.js";import"./Text-DWrrVuzo.js";import"./ZIndexLayer-B_2WS7je.js";import"./index-C-qtlBRV.js";import"./index-Bdt5goKR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cfc7Lsrm.js";import"./redux-toolkit.esm-B90ydxYX.js";import"./axisSelectors-VVXvaH2V.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D3J1TIz6.js";import"./tags-1ets24TJ.js";import"./Layer-Dbsvg8Tr.js";import"./types-BoCec363.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B6krMquY.js";import"./index-O2M0RtZP.js";import"./index-ARnUtcwK.js";import"./RechartsWrapper-Bk4tSFUi.js";import"./index-B4iZSpQo.js";import"./fillDefinitions-wWdzyFCn.js";import"./CartesianChart-CxFW__ov.js";import"./chartDataContext-Bj5QoBPw.js";import"./CategoricalChart-Dd9Rh9JI.js";import"./Symbols-Crdc9ijv.js";import"./symbol-CbNZKr0m.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles--WVJL8K6.js";import"./Rectangle-B_zqwh8E.js";import"./useAnimationId-B5oZ9mXS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BBaL-e3p.js";import"./tooltipContext-BK3xPTtq.js";import"./ErrorBarContext-DNU2Fith.js";import"./activeStyles-DTuJQvym.js";import"./SetGraphicalItem-BKOvnvti.js";import"./getZIndexFromUnknown-Djqno0dU.js";import"./useEffectiveDataKey-D7khUh-T.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
