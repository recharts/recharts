import{r as f,R as e}from"./iframe-DdNTVySf.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CCONlRzD.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B75EmlFU.js";import{C as k}from"./ComposedChart-DABe_sxy.js";import{X as K}from"./XAxis-CC_E6ZTb.js";import{L as v}from"./Legend-Sf4E-ui8.js";import{B as a}from"./Bar-DsyyhNvP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWh86op4.js";import"./get-DkFe6FfX.js";import"./Label-dP-Z6EDH.js";import"./Text-B4QiGuBt.js";import"./ZIndexLayer-D-YL8Oac.js";import"./index-BZt-x17V.js";import"./index-ChwFoEmJ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-nyF1VozD.js";import"./redux-toolkit.esm-vaxQUMJJ.js";import"./axisSelectors-DWS6TQ7j.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-YapXOHVW.js";import"./tags-1ets24TJ.js";import"./Layer-CJYG2dm4.js";import"./types--KO_cG4f.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BCUQiGlZ.js";import"./index-DnapfXhe.js";import"./index-Bg9H7kj0.js";import"./RechartsWrapper-DDcnYx5T.js";import"./index-or_NA0NR.js";import"./fillDefinitions-Cqc1Y-sB.js";import"./CartesianChart-B7LcaA2Z.js";import"./chartDataContext-DHAEZ5am.js";import"./CategoricalChart-j-CZBfiB.js";import"./Symbols-DHwQ53Sh.js";import"./symbol-XaAd_tJ6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CWGipcp_.js";import"./Rectangle-CjQqSfqD.js";import"./useAnimationId-CWtjqqtC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C87CFS_M.js";import"./tooltipContext-BvCm3nx9.js";import"./ErrorBarContext-DJ8t2Fpn.js";import"./activeStyles-Be80dC9R.js";import"./SetGraphicalItem-BEN8N4-p.js";import"./getZIndexFromUnknown-DwLFM8n7.js";import"./useEffectiveDataKey-BhwIma1g.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
