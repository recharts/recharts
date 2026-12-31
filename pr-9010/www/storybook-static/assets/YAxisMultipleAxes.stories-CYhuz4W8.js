import{R as t}from"./iframe-j5n-ak9P.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BEi4Jyr9.js";import{R as l}from"./zIndexSlice-D2n8CObK.js";import{C as x}from"./ComposedChart-CUYW2mVB.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DnvKCEN-.js";import{L as a}from"./Line-KZkdhsjy.js";import{X as c}from"./XAxis-dDi_e2KX.js";import{T as g}from"./Tooltip-ClaFyKS3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvv4D0o9.js";import"./get-DkFe6FfX.js";import"./Label-bLvmB8OI.js";import"./Text-CzD7_MoZ.js";import"./ZIndexLayer-DESt4Aik.js";import"./index-DQcmNSVg.js";import"./index-8XruwyLN.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-8JQ8Fcij.js";import"./redux-toolkit.esm-CUW6cEsC.js";import"./zoomAnimationRegistry-B0UNVgVE.js";import"./renderedTicksSlice-DApC_M6d.js";import"./index-z_Z7oGU5.js";import"./index-DWIrUoCq.js";import"./axisSelectors-Xt7VOpWZ.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BjYXU0ht.js";import"./tags-1ets24TJ.js";import"./Layer-C5OIJZfB.js";import"./types-DZYYsXib.js";import"./getTicks-CsCby9YI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Bs5QDBv3.js";import"./index-D7termeg.js";import"./fillDefinitions-DrfLNtVO.js";import"./CartesianChart-Dop_GBHj.js";import"./chartDataContext-MXTVVFKB.js";import"./CategoricalChart-C74Foe9t.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CkFgg4qA.js";import"./Rectangle-3hjFU0y1.js";import"./useAnimationId-dkHgVeLE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-5eMEx_FC.js";import"./tooltipContext-DUmDujKf.js";import"./ErrorBarContext-BSzVMHeL.js";import"./activeRowSelectors-DtcoAm4P.js";import"./activeStyles-BDmvPcGm.js";import"./SetGraphicalItem-C1HkTZ6i.js";import"./getZIndexFromUnknown-QvpOgWxl.js";import"./useEffectiveDataKey-DK_apZri.js";import"./combineBarPosition-3TUphmd6.js";import"./Curve-BHNGQ49Q.js";import"./step-DAb5xyMN.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DDYx1ivQ.js";import"./Dot-Dx_1VoSj.js";import"./Symbols-BFdBgD3x.js";import"./symbol-B5GTFl1l.js";import"./useIsDotOffScreen-Skh6yMkX.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DlGzGiwK.js";import"./Sector-BXiEb3eG.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
