import{R as t}from"./iframe-BXl_81OY.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-qJ_cwqdh.js";import{R as l}from"./zIndexSlice-Ce6ZxjCv.js";import{C as x}from"./ComposedChart-aGxFG1DN.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BnO4bA9t.js";import{L as a}from"./Line-zL_83iOv.js";import{X as c}from"./XAxis-D002BYdE.js";import{T as g}from"./Tooltip-BgZlI-v_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B72ogqoE.js";import"./get-cmkoey9f.js";import"./Label-Cxl8YhV9.js";import"./Text-C-_IW7r9.js";import"./ZIndexLayer-Dqgp35Oc.js";import"./index-j2LVoBD-.js";import"./index-lX-TpieS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DZNyqU6p.js";import"./redux-toolkit.esm-Bq4_LG-o.js";import"./axisSelectors-0kKFzIda.js";import"./diverging-B2dCNPt6.js";import"./CartesianAxis-BjEiDHSO.js";import"./Layer-DDVCUvU7.js";import"./types-Bu8gRljY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-k_cSE0Zx.js";import"./index-CQsr-j4F.js";import"./index-CxFVHvzb.js";import"./RechartsWrapper-BhSb2_6r.js";import"./index-Bxvi2pkw.js";import"./fillDefinitions-BChsH9dj.js";import"./CartesianChart-CgaqYGi2.js";import"./chartDataContext-BZPnLicn.js";import"./CategoricalChart-cEFlTf56.js";import"./dataEntryStyles-B7bP0NMT.js";import"./Rectangle-KU8Bj0LC.js";import"./useAnimationId-BDdxgv_1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B402cA10.js";import"./tooltipContext-Lt4vEx3n.js";import"./ErrorBarContext-CiMHOrUv.js";import"./activeStyles-CjNfNMRt.js";import"./SetGraphicalItem-C5UVEAZG.js";import"./getZIndexFromUnknown-Dvt475KQ.js";import"./useEffectiveDataKey-Dl719bV2.js";import"./useZoomAwareAnimation-BRIfRnzt.js";import"./omit-DWAEh-SC.js";import"./isArguments-zymKnsAs.js";import"./getRadiusAndStrokeWidthFromDot-NpuwKqq5.js";import"./Curve-FYdRVvx6.js";import"./step-BMGV6p97.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Bav6SQeB.js";import"./Dot-CFrlpu_P.js";import"./Symbols-CmJa7GDo.js";import"./symbol-MZRFSfNf.js";import"./getUniqPayload-DIIsuy7y.js";import"./uniqBy-DU6n0RSH.js";import"./iteratee-zFKISd6k.js";import"./Cross-Btm9zIoX.js";import"./Sector-DQgAgfjS.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
