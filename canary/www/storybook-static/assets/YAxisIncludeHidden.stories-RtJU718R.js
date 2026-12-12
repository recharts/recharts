import{r as f,R as e}from"./iframe-VuE8PTxv.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-ClCtJiBx.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CcAx_CG2.js";import{C as k}from"./ComposedChart-DIeE3kpO.js";import{X as K}from"./XAxis-BjPArd9Z.js";import{L as v}from"./Legend-C3eOncbx.js";import{B as a}from"./Bar-BnpGVOu_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B8MXme8e.js";import"./get-DkFe6FfX.js";import"./Label-CHRzII4X.js";import"./Text-BbBT9jXS.js";import"./ZIndexLayer-DF7KUTj6.js";import"./index-CZAhXS4y.js";import"./index-BU_4eY9o.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CWkE3Phc.js";import"./redux-toolkit.esm-DQ6Ih-fJ.js";import"./axisSelectors-CfyGzjgE.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-T239jAvh.js";import"./tags-1ets24TJ.js";import"./Layer-CewIE0jt.js";import"./types-CPvQ9oYQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DCvrPM6K.js";import"./index-BYO39o2F.js";import"./index-B1ztML1I.js";import"./RechartsWrapper-D6l1ngMW.js";import"./index-CQ-DRfUd.js";import"./fillDefinitions-BqsD6cQx.js";import"./CartesianChart-CMUasS6m.js";import"./chartDataContext-53xseStf.js";import"./CategoricalChart-Dgiwh1FF.js";import"./Symbols-BfWhd83n.js";import"./symbol-Da8oCdry.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BH9jFh2c.js";import"./Rectangle-V-vNC-Fg.js";import"./useAnimationId-92hFpGkc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-S8vzR-Ey.js";import"./tooltipContext-U4d1vnMq.js";import"./ErrorBarContext-BMQf8ZfM.js";import"./activeStyles-Bh0UHTrQ.js";import"./SetGraphicalItem-7kUUHQQF.js";import"./getZIndexFromUnknown-BU-onAIA.js";import"./useEffectiveDataKey-DBEZLmpn.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
