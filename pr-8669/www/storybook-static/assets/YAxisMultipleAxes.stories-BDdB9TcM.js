import{R as t}from"./iframe-Dtz36kF9.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bd7oftid.js";import{R as l}from"./zIndexSlice-C95KQRU9.js";import{C as x}from"./ComposedChart-Burfiz0m.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Szoya1uc.js";import{L as a}from"./Line-zPzYskSo.js";import{X as c}from"./XAxis-B-xvXGUK.js";import{T as g}from"./Tooltip-CmdjGk7g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cucm-EkH.js";import"./get-DkFe6FfX.js";import"./Label-D07Ib0Ee.js";import"./Text-Dq0qmzea.js";import"./ZIndexLayer-C3b1odwG.js";import"./index-DxzK5kKc.js";import"./index-CGMuCvrm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DtRZKdV4.js";import"./redux-toolkit.esm-DbcOLvSI.js";import"./axisSelectors-C2UrAbNp.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CRok0_r_.js";import"./tags-1ets24TJ.js";import"./Layer-Bl7Z3srU.js";import"./types-CoLVgk8-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C4kerW9b.js";import"./index-CgLK5BIJ.js";import"./index-CYFAlnbt.js";import"./RechartsWrapper-C7riDdME.js";import"./index-B7qSlXhu.js";import"./fillDefinitions-Br0PgZNB.js";import"./CartesianChart-BsVR-XR0.js";import"./chartDataContext-EcUnH2md.js";import"./CategoricalChart-DQhNKaaE.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CqDuDljr.js";import"./Rectangle-DWC32nDm.js";import"./useAnimationId-D_fR_hfZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dq4PvioY.js";import"./tooltipContext-WrvhojDe.js";import"./ErrorBarContext-BHgvkLEH.js";import"./activeStyles-CNK976MB.js";import"./SetGraphicalItem-Clx_uoaH.js";import"./getZIndexFromUnknown-CKqHP_jl.js";import"./useEffectiveDataKey-gPqQk3nn.js";import"./useIsDotOffScreen-D2y9NSkS.js";import"./Curve-Bg839w-O.js";import"./step-AejvJTmA.js";import"./path-BBMZd4YL.js";import"./ActivePoints-S9N6PuNs.js";import"./Dot-B-LHTQCm.js";import"./Symbols-CGzzXLe-.js";import"./symbol-BG_ARKpA.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BwkKN6TL.js";import"./Sector-KJpmQXss.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
