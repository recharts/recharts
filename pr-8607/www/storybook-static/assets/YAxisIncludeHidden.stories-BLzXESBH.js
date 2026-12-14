import{r as f,R as e}from"./iframe-CnhN_5Xg.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-5934SOey.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BsKkINyr.js";import{C as k}from"./ComposedChart-B5jj9cTf.js";import{X as K}from"./XAxis-C-IcCnKd.js";import{L as v}from"./Legend-DfaDY7Hg.js";import{B as a}from"./Bar-BdExti4o.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DWkWozCC.js";import"./get-DkFe6FfX.js";import"./Label-DrGot7gW.js";import"./Text-D-lYkozA.js";import"./ZIndexLayer-BYJMKNHu.js";import"./index-BESi7sOk.js";import"./index-2mTxyYSm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BRZWh1xf.js";import"./redux-toolkit.esm-B31zEYFx.js";import"./axisSelectors-ButnN98w.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-De9k5y3C.js";import"./tags-1ets24TJ.js";import"./Layer-C7EuXWXQ.js";import"./types-BKpH7ibE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CuI8xRq-.js";import"./index-BQjZQXDD.js";import"./index-CiNjHGtd.js";import"./RechartsWrapper-xPu1lHPj.js";import"./index-pYqBHdqJ.js";import"./fillDefinitions-4IrlDpVJ.js";import"./CartesianChart-DAT6WwVc.js";import"./chartDataContext-Brp59_M1.js";import"./CategoricalChart-DWYEOFVU.js";import"./Symbols-BIn4JGNQ.js";import"./symbol-BwO-c_fw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CTkbgciJ.js";import"./Rectangle-C0nTrrLg.js";import"./useAnimationId-3lcmebvr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C6-x9pdd.js";import"./tooltipContext-sqNpsw8Q.js";import"./ErrorBarContext-C9horUEP.js";import"./activeStyles-DTUC_KKJ.js";import"./SetGraphicalItem-KPW2_YVO.js";import"./getZIndexFromUnknown-CYcnMxx6.js";import"./useEffectiveDataKey-Cl1nu732.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
