import{r as f,R as e}from"./iframe-CRI-s_VR.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C0Z6Lieq.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CJzYzqLB.js";import{C as k}from"./ComposedChart-ClERJUU8.js";import{X as K}from"./XAxis-svif7B8f.js";import{L as v}from"./Legend-BvgGq6W2.js";import{B as a}from"./Bar-EnSsrSRr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DBm1VC2l.js";import"./get-DkFe6FfX.js";import"./Label-t7W1aGp0.js";import"./Text-DjEFEp56.js";import"./ZIndexLayer-DRo4lx2e.js";import"./index-DLAWzDzB.js";import"./index-zSOqWWK2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CSY-T7HB.js";import"./redux-toolkit.esm-BzQOVD1R.js";import"./axisSelectors-B6M5cAZT.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DigC5tO3.js";import"./tags-1ets24TJ.js";import"./Layer-CMrZgKdn.js";import"./types-Dvxlu7HY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DdaMGCAN.js";import"./index-CmJsjmjz.js";import"./index-BbybdsZK.js";import"./RechartsWrapper-DY5dWwM1.js";import"./index-GMlzOelA.js";import"./fillDefinitions-ffn-gQpo.js";import"./CartesianChart-Bg4frQtm.js";import"./chartDataContext-DySLBeNR.js";import"./CategoricalChart-DbImi5Ml.js";import"./Symbols-BdClyXBc.js";import"./symbol-BYIkr6hg.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CgoTqq9P.js";import"./Rectangle-Cdxpiyn3.js";import"./useAnimationId-uy-uN1ve.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-hg8Z2hVZ.js";import"./tooltipContext-C0RRwKb0.js";import"./ErrorBarContext-P0OD53YC.js";import"./activeStyles-SpEaJlaZ.js";import"./SetGraphicalItem-Ct0JVK5M.js";import"./getZIndexFromUnknown-CdENk2ye.js";import"./useEffectiveDataKey-Bjhswz_p.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
