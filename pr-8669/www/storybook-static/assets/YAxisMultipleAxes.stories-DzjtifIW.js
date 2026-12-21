import{R as t}from"./iframe-onB1np7J.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BSFeRNC-.js";import{R as l}from"./zIndexSlice-5Gas_rI7.js";import{C as x}from"./ComposedChart-eZTnVsyF.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B_0mX9yn.js";import{L as a}from"./Line-WeM-2-so.js";import{X as c}from"./XAxis-Cw5gMa2X.js";import{T as g}from"./Tooltip-CM3bNfoF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPuRLb2Q.js";import"./get-DkFe6FfX.js";import"./Label-Cfnk2W3H.js";import"./Text-Bq8E0Pil.js";import"./ZIndexLayer-C4AfchXU.js";import"./index-BC5TVvnJ.js";import"./index-Cgudwudw.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-xGnkqyer.js";import"./redux-toolkit.esm-IW2FJQ1j.js";import"./axisSelectors-BmXKXKG_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-EXZWBAS8.js";import"./tags-1ets24TJ.js";import"./Layer-CUsu_2j9.js";import"./types-BRTHR7SU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DgWCjD8S.js";import"./index-B1g8FNOV.js";import"./index-DK7-Y6bH.js";import"./RechartsWrapper-DyLMcEh3.js";import"./index-BRABWzEp.js";import"./fillDefinitions-BxM3uN7u.js";import"./CartesianChart-DFSswSdA.js";import"./chartDataContext-DaJC_VaS.js";import"./CategoricalChart-BdRHBa4I.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BONXU8AP.js";import"./Rectangle-DPdsF3BM.js";import"./useAnimationId-BIRH074a.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CASSF5Ub.js";import"./tooltipContext-DVDawZFE.js";import"./ErrorBarContext-Fzl2_tWS.js";import"./activeStyles-WHgACugh.js";import"./SetGraphicalItem-BEelELEg.js";import"./getZIndexFromUnknown-LU4en1fc.js";import"./useEffectiveDataKey-Dbce5Dam.js";import"./getMaxDotSize-BWTuErRR.js";import"./Curve-C2mc5coF.js";import"./step-Ca_rmgF4.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C9Deswt3.js";import"./Dot-BO3VEWdU.js";import"./Symbols-B9nB6fAR.js";import"./symbol-D8MdEfaS.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BU8xkafV.js";import"./Sector-DfBjhffa.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
