import{r as f,R as e}from"./iframe-DHUvEfiU.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-6oz9ZbYn.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CRUSiPpQ.js";import{C as k}from"./ComposedChart-D-gtvT6U.js";import{X as K}from"./XAxis-Dy7zlOTp.js";import{L as v}from"./Legend-Dj5UscoQ.js";import{B as a}from"./Bar-Cloy7Clf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C8OkRzg2.js";import"./get-DkFe6FfX.js";import"./Label-xwopqwyP.js";import"./Text-DbbZHWIu.js";import"./ZIndexLayer-BDJe76H1.js";import"./index-DwqXiqkl.js";import"./index-C5rVnuy5.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-rMhi08kN.js";import"./redux-toolkit.esm-BdAfaXNj.js";import"./axisSelectors-mr3hyeaa.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BXFWNciL.js";import"./tags-1ets24TJ.js";import"./Layer-te4AewE4.js";import"./types-BWok7-0S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CcH1j9ic.js";import"./index-z7jBZ-TX.js";import"./index-ByDW-Cwa.js";import"./RechartsWrapper-BMun2ap1.js";import"./index-Drzpzfib.js";import"./fillDefinitions-TrKvkIUK.js";import"./CartesianChart-CxrSXvz5.js";import"./chartDataContext-DP7Kv9zN.js";import"./CategoricalChart-DY0iXUSJ.js";import"./Symbols-BzsZCxqZ.js";import"./symbol-CjbwcTmU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CgxNznDO.js";import"./Rectangle-9e86epNn.js";import"./useAnimationId-658BqWD4.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-fYwl1kR1.js";import"./tooltipContext-ByGr69_G.js";import"./ErrorBarContext-mzc6OFv0.js";import"./activeStyles-CD0Y8TQR.js";import"./SetGraphicalItem-B8sTIKyx.js";import"./getZIndexFromUnknown-COehmpUJ.js";import"./useEffectiveDataKey-C6dijrMU.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
