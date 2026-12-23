import{r as f,R as e}from"./iframe-BKbzpc9F.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BVumdnyZ.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-whSzxLuy.js";import{C as k}from"./ComposedChart-BQdhAsyL.js";import{X as K}from"./XAxis-DcJx7B7q.js";import{L as v}from"./Legend-BnExI1gZ.js";import{B as a}from"./Bar-DoUiVU0e.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BhzQLT97.js";import"./get-DkFe6FfX.js";import"./Label-CwqB9uS2.js";import"./Text-DrxIdZGX.js";import"./ZIndexLayer-DqVfkzfH.js";import"./index-DZH3ERku.js";import"./index-B4D3SGAq.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B9XmhM5D.js";import"./redux-toolkit.esm-B63v5tK6.js";import"./axisSelectors-zXyD4Hry.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DxPBZBK-.js";import"./tags-1ets24TJ.js";import"./Layer-LqrRcF8c.js";import"./types-CQGbymIq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D7T-ckGs.js";import"./index-CKeBO3Zh.js";import"./index-cufGirDL.js";import"./RechartsWrapper-DmdrEyUY.js";import"./index-DVNcEziL.js";import"./fillDefinitions-DP-IIanh.js";import"./CartesianChart-B6UpJCKi.js";import"./chartDataContext-BfzHPWfm.js";import"./CategoricalChart-CAdKp0SV.js";import"./Symbols-DQrXZ8Fe.js";import"./symbol-DTxJ33kn.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-_T3_AIMW.js";import"./Rectangle-CEIBCUpg.js";import"./useAnimationId-CBalTV-K.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CybG6HPt.js";import"./tooltipContext-C-dMs-wh.js";import"./ErrorBarContext-CExw3_fe.js";import"./activeStyles-C6w9r86G.js";import"./SetGraphicalItem-D6m8XRnx.js";import"./getZIndexFromUnknown-CHpoxOeC.js";import"./useEffectiveDataKey-bGrkve_B.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
