import{R as t}from"./iframe-BYUfLjyj.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CtaOS6vh.js";import{R as l}from"./zIndexSlice-DHUcW_0z.js";import{C as x}from"./ComposedChart-aOT2h0kh.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-QBgPzdhp.js";import{L as a}from"./Line-GHlKhskC.js";import{X as c}from"./XAxis-DdsgX-yN.js";import{T as g}from"./Tooltip-CFcZ5Emd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLpVehjd.js";import"./get-cmkoey9f.js";import"./Label-NNVlpoJR.js";import"./Text-CSeuahba.js";import"./ZIndexLayer-CvItCfrE.js";import"./index-BkCJFHPz.js";import"./index-C-yXQy62.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C4OGkbm_.js";import"./redux-toolkit.esm-CTW9FCWn.js";import"./axisSelectors-DdUPMYju.js";import"./diverging-BJIVmE5T.js";import"./CartesianAxis-D9iC_vBI.js";import"./Layer-BPXormFX.js";import"./types-h3-36z1l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CsQ0kVd-.js";import"./index-LpMmYhHB.js";import"./index-rV_ke-HA.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-z_y-i9Pw.js";import"./index-BI3cGBnK.js";import"./fillDefinitions-B_honxpH.js";import"./CartesianChart-DTytTUQb.js";import"./chartDataContext-iBSGJXlN.js";import"./CategoricalChart-BljC2ufw.js";import"./dataEntryStyles-Drv34zzT.js";import"./Rectangle-XU2ToEtv.js";import"./useAnimationId-D2UAMXXJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-76HuZeFc.js";import"./tooltipContext-D7kEUKIz.js";import"./ErrorBarContext-B_Jlz-d2.js";import"./activeStyles-D9OlQ61l.js";import"./SetGraphicalItem-DjtqkGQ0.js";import"./getZIndexFromUnknown-gC5h0ZD_.js";import"./useEffectiveDataKey-BF4Mp5PQ.js";import"./useZoomAwareAnimation-BvzuNGgF.js";import"./omit-DmlsRcAO.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Be68CDte.js";import"./Curve-B7MOpXYA.js";import"./step-CgVatbTV.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DGV42ruu.js";import"./Dot-CbRs47BR.js";import"./Symbols-AtdqkDXX.js";import"./symbol-BXoSTjhG.js";import"./getUniqPayload-CBNXSx_Q.js";import"./uniqBy-C37Ll_6r.js";import"./iteratee-DRqNqpl1.js";import"./Cross-Ddg053wP.js";import"./Sector-BNmDDU3p.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
