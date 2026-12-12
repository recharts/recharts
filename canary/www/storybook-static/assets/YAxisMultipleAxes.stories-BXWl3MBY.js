import{R as t}from"./iframe-BqD3Cz8S.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DzKJmZZp.js";import{R as l}from"./zIndexSlice-BT736LKD.js";import{C as x}from"./ComposedChart-BwLxXBsu.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BHSD0G4_.js";import{L as a}from"./Line-luPjNLN0.js";import{X as c}from"./XAxis-CvOJbXGo.js";import{T as g}from"./Tooltip-C-7JwGKC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Mr45pHNS.js";import"./get-DkFe6FfX.js";import"./Label-BAiFco2W.js";import"./Text-mt3nj6pY.js";import"./ZIndexLayer-UdrwQaYC.js";import"./index-u2O-U2Xr.js";import"./index-B27iQVil.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-HVCoTB7z.js";import"./redux-toolkit.esm-DO9D7BNY.js";import"./axisSelectors-CmVkt0mI.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DzfA8ijp.js";import"./tags-1ets24TJ.js";import"./Layer-CKuN6Fus.js";import"./types-CsNTLv8Z.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DPWfFxKT.js";import"./index-CypDg7ML.js";import"./index-B_bybSND.js";import"./RechartsWrapper-4xxS5bJ0.js";import"./index-CEGRpl4A.js";import"./fillDefinitions-7zB1LkLp.js";import"./CartesianChart-CC9aIdRz.js";import"./chartDataContext-lBal18WC.js";import"./CategoricalChart-2xeSgUqj.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-yqrzoCmw.js";import"./Rectangle-DiCcaPP_.js";import"./useAnimationId-CYHLg0Ve.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CiBDMWWe.js";import"./tooltipContext-Bp7tW2HN.js";import"./ErrorBarContext-BYuZXFa2.js";import"./activeStyles-D16icDjG.js";import"./SetGraphicalItem-BPmvVYBw.js";import"./getZIndexFromUnknown-BX8B5JP4.js";import"./useEffectiveDataKey-DNqSrBdt.js";import"./getRadiusAndStrokeWidthFromDot-wuyH9rO8.js";import"./Curve-g_0_Zj04.js";import"./step-Ccjtrk_G.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D6rLy6Bx.js";import"./Dot-D68BuMdz.js";import"./Symbols-CPwe2z-R.js";import"./symbol-BTNMckjk.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-T-R8OLp-.js";import"./Sector-DWq73zR-.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
