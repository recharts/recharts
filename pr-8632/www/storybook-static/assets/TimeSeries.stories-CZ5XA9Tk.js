import{R as e}from"./iframe-zN14JrNE.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-6c-6Fx1r.js";import{R as h}from"./zIndexSlice-OhZdp9Nr.js";import{C as g}from"./ComposedChart-CUWkCOD7.js";import{L as x}from"./Line-CEqosu6a.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Bdi8IERU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DN8Q4a0S.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-CkDlzfzr.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-iaS6tUfF.js";import"./index-CgkVAarX.js";import"./index-B6YgcAmF.js";import"./Layer-CkSQeF9K.js";import"./Text-CQDqo5PC.js";import"./ZIndexLayer-CZAReSIy.js";import"./Label-CMMhgTcs.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bunr2M5f.js";import"./types-s5GvO1EN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-hFEcgiaK.js";import"./index-DNHO_Sdj.js";import"./index-DaTFpj1P.js";import"./axisSelectors-rvfV3LgQ.js";import"./RechartsWrapper-CxyVY5Sf.js";import"./index-Bj6dmn0v.js";import"./fillDefinitions-lMOEArmz.js";import"./CartesianChart-Cv26Wwnx.js";import"./chartDataContext-DAMOtxbX.js";import"./CategoricalChart-kTp0c58-.js";import"./getRadiusAndStrokeWidthFromDot-BAWq7xhW.js";import"./Curve-D74xf04_.js";import"./step-GpkvzVNw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DBmrxtDl.js";import"./dataEntryStyles-DDDTDgOu.js";import"./ActivePoints-I8MpBU6a.js";import"./Dot-DmolsPIz.js";import"./activeStyles-D8KZ5dTW.js";import"./Symbols-CR5ovuny.js";import"./symbol-B0IPbJZN.js";import"./ErrorBarContext-C50I6CaZ.js";import"./SetGraphicalItem-C7be782Q.js";import"./ActiveShapeUtils-D9wc2kwz.js";import"./useEffectiveDataKey-CQ5H4exv.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bw3-8M5T.js";import"./Rectangle-Dc974r7R.js";import"./util-Dxo8gN5i.js";import"./Sector-Ds5XGR2n.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
